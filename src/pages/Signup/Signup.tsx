import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Phone, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { signupSchema, type SignupFormData } from '../../schemas/auth';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import FormField from '../../components/FormField/FormField';
import Button from '../../components/Button/Button';
import PasswordStrength from '../../components/PasswordStrength/PasswordStrength';
import styles from './Signup.module.css';

export default function Signup() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', phone: '', password: '', confirmPassword: '', terms: false },
  });

  const password = watch('password');

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success(`Account created for ${data.name}!`);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to get started"
      footer={<>Already have an account? <Link to="/">Sign In</Link></>}
    >
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <FormField
          label="Full Name"
          placeholder="John Doe"
          icon={<User size={18} />}
          registration={register('name')}
          error={errors.name}
          autoFocus
        />
        <FormField
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail size={18} />}
          registration={register('email')}
          error={errors.email}
        />
        <FormField
          label="Phone (optional)"
          type="tel"
          placeholder="9876543210"
          icon={<Phone size={18} />}
          registration={register('phone')}
          error={errors.phone}
        />
        <div>
          <FormField
            label="Password"
            type="password"
            placeholder="Min. 8 characters"
            icon={<Lock size={18} />}
            registration={register('password')}
            error={errors.password}
          />
          <PasswordStrength password={password} />
        </div>
        <FormField
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
          icon={<Lock size={18} />}
          registration={register('confirmPassword')}
          error={errors.confirmPassword}
        />
        <label className={styles.terms}>
          <input type="checkbox" {...register('terms')} />
          <span>
            I agree to the <a href="#">Terms of Service</a> and{' '}
            <a href="#">Privacy Policy</a>
          </span>
        </label>
        {errors.terms && (
          <span className={styles.errorText}>{errors.terms.message}</span>
        )}
        <Button loading={loading}>Create Account</Button>
      </form>
    </AuthLayout>
  );
}
