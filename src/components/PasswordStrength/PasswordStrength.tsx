import styles from './PasswordStrength.module.css';

interface Props {
  password: string;
}

const CHECKS = [
  (p: string) => p.length >= 8,
  (p: string) => /[A-Z]/.test(p),
  (p: string) => /\d/.test(p),
  (p: string) => /[^A-Za-z0-9]/.test(p),
];

const LEVELS = ['Weak', 'Fair', 'Good', 'Strong'] as const;
const COLORS = ['#ef4444', '#eab308', '#3b82f6', '#22c55e'];
const CLASSES = ['weak', 'fair', 'good', 'strong'] as const;

export default function PasswordStrength({ password }: Props) {
  if (!password) return null;

  const score = CHECKS.reduce((s, check) => s + (check(password) ? 1 : 0), 0);
  if (score === 0) return null;

  return (
    <div className={styles.container}>
      <div className={styles.bar}>
        {CHECKS.map((_, i) => (
          <div
            key={i}
            className={styles.segment}
            style={i < score ? { background: COLORS[score - 1] } : undefined}
          />
        ))}
      </div>
      <span className={`${styles.label} ${styles[CLASSES[score - 1]]}`}>
        {LEVELS[score - 1]}
      </span>
    </div>
  );
}
