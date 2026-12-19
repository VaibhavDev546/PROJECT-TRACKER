import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import { EmptyState } from '@/components/common/States';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import { GuestRoute, ProtectedRoute } from './ProtectedRoute';

const Dashboard = lazy(() => import('@/pages/dashboard/DashboardPage'));
const Projects = lazy(() => import('@/pages/projects/ProjectsPage'));
const ProjectDetails = lazy(() => import('@/pages/projects/ProjectDetailsPage'));
const Modules = lazy(() => import('@/pages/modules/ModulesPage'));
const ModuleDetails = lazy(() => import('@/pages/modules/ModuleDetailsPage'));
const Features = lazy(() => import('@/pages/features/FeaturesPage'));
const History = lazy(() => import('@/pages/history/HistoryPage'));
const Settings = lazy(() => import('@/pages/settings/SettingsPage'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:projectId" element={<ProjectDetails />} />
          <Route path="modules" element={<Modules />} />
          <Route path="modules/:moduleId" element={<ModuleDetails />} />
          <Route path="features" element={<Features />} />
          <Route path="history" element={<History />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<EmptyState title="Page not found" />} />
        </Route>
      </Route>
    </Routes>
  );
}
