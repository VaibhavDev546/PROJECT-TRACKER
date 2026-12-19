import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSetRecoilState } from 'recoil';
import { CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { applyServerErrors } from '@/components/common/FormDialog';
import { authState } from '@/store/atoms';
import { setToken } from '@/utils/token';

export default function AuthForm({ title, schema, defaultValues, onSubmit, submitLabel, footer, children }) {
  const form = useForm({ resolver: zodResolver(schema), defaultValues });
  const setAuth = useSetRecoilState(authState);
  const busy = form.formState.isSubmitting;

  async function submit(values) {
    try {
      const { data } = await onSubmit(values);
      setToken(data.token);
      setAuth({ status: 'authenticated', user: data.user });
    } catch (error) {
      applyServerErrors(form, error);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm p-6">
        <div className="mb-6 flex flex-col items-center gap-2">
          <span className="rounded-lg bg-primary p-2 text-white"><CheckSquare className="size-6" /></span>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(submit)} noValidate className="space-y-4">
            {children}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? 'Please wait…' : submitLabel}</Button>
          </form>
        </FormProvider>
        <p className="mt-4 text-center text-sm text-muted-foreground">{footer}</p>
      </Card>
    </main>
  );
}
