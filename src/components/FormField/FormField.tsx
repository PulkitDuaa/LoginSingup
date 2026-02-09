import { useState, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import styles from './FormField.module.css';

interface Props {
  label: string;
  type?: string;
  placeholder?: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  icon?: ReactNode;
  autoFocus?: boolean;
}

export default function FormField({
  label,
  type = 'text',
  placeholder,
  error,
  registration,
  icon,
  autoFocus,
}: Props) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <div className={`${styles.inputWrapper} ${error ? styles.hasError : ''}`}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <input
          className={styles.input}
          type={isPassword && visible ? 'text' : type}
          placeholder={placeholder}
          autoFocus={autoFocus}
          {...registration}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setVisible((v) => !v)}
            tabIndex={-1}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <span className={styles.errorText}>{error.message}</span>}
    </div>
  );
}
