import type { ReactNode } from 'react';
import styles from './Button.module.css';

interface Props {
  children: ReactNode;
  loading?: boolean;
  type?: 'submit' | 'button';
  disabled?: boolean;
}

export default function Button({
  children,
  loading,
  type = 'submit',
  disabled,
}: Props) {
  return (
    <button
      className={styles.button}
      type={type}
      disabled={loading || disabled}
    >
      {loading && <span className={styles.spinner} />}
      {children}
    </button>
  );
}
