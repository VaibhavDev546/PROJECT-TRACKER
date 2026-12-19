import { Toaster } from 'sonner';
import AppRoutes from '@/routes/AppRoutes';
import AuthProvider from '@/routes/AuthProvider';

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  );
}
