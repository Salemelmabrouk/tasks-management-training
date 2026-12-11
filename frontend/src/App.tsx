import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './components/shared/DashboardLayout';
import { ProtectedRoute } from './components/shared/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import UpdatePasswordPage from './pages/UpdatePasswordPage';
import ProjectsPage from './pages/ProjectsPage';

// مكون مؤقت (هيتبدل بـ ProjectsPage بعدين)
function PlaceholderSection({ title }: { title: string }) {
  return (
    <div className="rounded-xl border border-border-20 bg-white p-6 shadow-sm">
      <h1 className="text-h3 font-semibold text-primary-active">{title}</h1>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* ── Auth Pages (مستقلة) ── */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/login"
        element={
          <ProtectedRoute requireAuth={false}>
            <LoginPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/sign-up"
        element={
          <ProtectedRoute requireAuth={false}>
            <SignUpPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/forgot-password"
        element={
          <ProtectedRoute requireAuth={false}>
            <ForgotPasswordPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/update-password"
        element={
          <ProtectedRoute requireAuth={true}>
            <UpdatePasswordPage />
          </ProtectedRoute>
        }
      />

      {/* ── Authenticated Dashboard Layout ── */}
      <Route
        element={
          <ProtectedRoute requireAuth={true}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
      <Route path="/project" element={<ProjectsPage />} />
        <Route path="/statistics" element={<PlaceholderSection title="My Statistics" />} />
        <Route path="/project/epics" element={<PlaceholderSection title="Epics" />} />
        <Route path="/project/tasks" element={<PlaceholderSection title="Tasks" />} />
        <Route path="/project/members" element={<PlaceholderSection title="Members" />} />
        <Route path="/project/details" element={<PlaceholderSection title="Details" />} />
      </Route>
    </Routes>
  );
}