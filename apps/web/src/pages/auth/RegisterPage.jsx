import { Link, useLocation } from 'react-router-dom';
import { TextField } from '@/components/common/FormFields';
import { authService } from '@/services/auth.service';
import { registerSchema } from '@/validations/schemas';
import AuthForm from './AuthForm';

export default function RegisterPage() {
  const { state } = useLocation();
  return (
    <AuthForm title="Create account" submitLabel="Register" schema={registerSchema} defaultValues={{ name: '', email: '', password: '' }} onSubmit={authService.register}
      footer={<>Already registered? <Link className="text-primary hover:underline" to="/login" state={state}>Log in</Link></>}>
      <TextField name="name" label="Name" autoComplete="name" autoFocus />
      <TextField name="email" label="Email" type="email" autoComplete="email" />
      <TextField name="password" label="Password" type="password" autoComplete="new-password" hint="At least 8 characters" />
    </AuthForm>
  );
}
