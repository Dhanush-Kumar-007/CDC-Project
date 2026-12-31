import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute';

import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

const StudentLogin = lazy(() => import('./pages/auth/StudentLogin'));
const StudentRegister = lazy(() => import('./pages/auth/StudentRegister'));
const AdminLogin = lazy(() => import('./pages/auth/AdminLogin'));

const StudentDashboard = lazy(() => import('./pages/student/StudentDashboard'));
const StudentProfile = lazy(() => import('./pages/student/StudentProfile'));
const JobListing = lazy(() => import('./pages/student/JobListing'));
const JobDetailPage = lazy(() => import('./pages/student/JobDetailPage'));
const MyApplications = lazy(() => import('./pages/student/MyApplications'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ManageJobs = lazy(() => import('./pages/admin/ManageJobs'));
const JobFormPage = lazy(() => import('./pages/admin/JobFormPage'));
const ApplicantsPage = lazy(() => import('./pages/admin/ApplicantsPage'));

const App = () => (
  <Suspense fallback={<p role="status">Loading page...</p>}>
  <Routes>
    {/* Public */}
    <Route path="/login" element={<StudentLogin />} />
    <Route path="/register" element={<StudentRegister />} />
    <Route path="/admin/login" element={<AdminLogin />} />

    {/* Student portal */}
    <Route element={<ProtectedRoute allowedRole="student" />}>
      <Route element={<StudentLayout />}>
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/jobs" element={<JobListing />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/profile" element={<StudentProfile />} />
      </Route>
    </Route>

    {/* Admin portal */}
    <Route element={<ProtectedRoute allowedRole="admin" />}>
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/jobs" element={<ManageJobs />} />
        <Route path="/admin/jobs/new" element={<JobFormPage />} />
        <Route path="/admin/jobs/:id/edit" element={<JobFormPage />} />
        <Route path="/admin/jobs/:jobId/applicants" element={<ApplicantsPage />} />
      </Route>
    </Route>

    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
  </Suspense>
);

export default App;
