import type { ReactNode } from 'react';
import { Shield } from 'lucide-react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './AuthLayout.module.css';

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function AuthLayout({ title, subtitle, children, footer }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.themeToggle}>
          <ThemeToggle />
        </div>
        <header className={styles.header}>
          <div className={styles.logo}>
            <Shield size={24} color="#ffffff" />
          </div>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </header>
        {children}
        {footer && <p className={styles.footer}>{footer}</p>}
      </div>
    </div>
  );
}
