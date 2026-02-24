import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';

// Admin Pages
import { AdminDashboard } from './pages/Admin/Dashboard';
import { PostInternship } from './pages/Admin/PostInternship';
import { Applicants } from './pages/Admin/Applicants';
import { TaskManagement } from './pages/Admin/TaskManagement';
import { Reports } from './pages/Admin/Reports';

// Student Pages
import { StudentDashboard } from './pages/Student/Dashboard';
import { BrowseInternships } from './pages/Student/BrowseInternships';
import { MyTasks } from './pages/Student/MyTasks';

const ProtectedRoute = ({ children, role }: { children: React.ReactNode; role: 'admin' | 'student' }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== role) {
    return <Navigate to={user?.role === 'admin' ? '/admin' : '/student'} replace />;
  }

  return <>{children}</>;
};

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/student'} replace /> : <Login />
      } />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute role="admin">
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="post-internship" element={<PostInternship />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="tasks" element={<TaskManagement />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      {/* Student Routes */}
      <Route path="/student" element={
        <ProtectedRoute role="student">
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<StudentDashboard />} />
        <Route path="browse" element={<BrowseInternships />} />
        <Route path="tasks" element={<MyTasks />} />
        <Route path="feedback" element={<div>Feedback Page (Coming Soon)</div>} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
