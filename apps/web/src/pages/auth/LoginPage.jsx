import { Link, useLocation } from 'react-router-dom';
import { TextField } from '@/components/common/FormFields';
import { authService } from '@/services/auth.service';
import { loginSchema } from '@/validations/schemas';
import AuthForm from './AuthForm';

export default function LoginPage() {
  const { state } = useLocation();
  return (
    <AuthForm title="Log in" submitLabel="Log in" schema={loginSchema} defaultValues={{ email: '', password: '' }} onSubmit={authService.login}
      footer={<>No account? <Link className="text-primary hover:underline" to="/register" state={state}>Register</Link></>}>
      <TextField name="email" label="Email" type="email" autoComplete="email" autoFocus />
      <TextField name="password" label="Password" type="password" autoComplete="current-password" />
    </AuthForm>
  );
}
