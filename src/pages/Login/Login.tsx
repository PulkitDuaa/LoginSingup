import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginSchema, type LoginFormData } from '../../schemas/auth';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import FormField from '../../components/FormField/FormField';
import Button from '../../components/Button/Button';
import styles from './Login.module.css';

export default function Login() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success(`Welcome back, ${data.email}!`);
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to your account"
      footer={<>Don&apos;t have an account? <Link to="/signup">Sign Up</Link></>}
    >
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <FormField
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail size={18} />}
          registration={register('email')}
          error={errors.email}
          autoFocus
        />
        <FormField
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={<Lock size={18} />}
          registration={register('password')}
          error={errors.password}
        />
        <div className={styles.options}>
          <label className={styles.remember}>
            <input type="checkbox" />
            Remember me
          </label>
          <a href="#" className={styles.forgot}>
            Forgot password?
          </a>
        </div>
        <Button loading={loading}>Sign In</Button>
      </form>
    </AuthLayout>
  );
}
