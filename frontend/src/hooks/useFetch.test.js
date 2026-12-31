// @vitest-environment jsdom
import { renderHook, act, waitFor, cleanup } from '@testing-library/react';
import { it, expect, vi, afterEach } from 'vitest';
import { useFetch } from './useFetch';

afterEach(cleanup);
it.each(['resolve', 'reject'])('ignores stale %s after refresh', async mode => {
  let finish;
  const first = new Promise((resolve, reject) => { finish = mode === 'resolve' ? resolve : reject; });
  const fetcher = vi.fn().mockReturnValueOnce(first).mockResolvedValue('new');
  const { result } = renderHook(() => useFetch(fetcher));
  expect(result.current.loading).toBe(true);
  await act(() => result.current.refetch());
  await act(async () => finish('old'));
  expect(result.current.data).toBe('new');
  expect(result.current.error).toBeNull();
});
it('clears a server error on retry', async () => {
  const fetcher = vi.fn().mockRejectedValueOnce({response:{data:{message:'Offline'}}}).mockResolvedValue([]);
  const { result } = renderHook(() => useFetch(fetcher));
  await waitFor(() => expect(result.current.error).toBe('Offline'));
  await act(() => result.current.refetch());
  expect(result.current.error).toBeNull();
  expect(result.current.data).toEqual([]);
});
it('reloads for a changed filter', async () => {
  const { result, rerender } = renderHook(id => useFetch(async () => id, [id]), {initialProps:1});
  rerender(2);
  await waitFor(() => expect(result.current.data).toBe(2));
});
