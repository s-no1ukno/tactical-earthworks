import Link from 'next/link';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <div className={`container ${styles.root}`}>
      <p className={styles.kicker}>404 / PAGE NOT FOUND</p>
      <h1 className={styles.headline}>This road doesn&apos;t go anywhere.</h1>
      <p>That page isn&apos;t here. You can get back to the homepage below.</p>
      <Link href="/" className={styles.return}>Return home ↗</Link>
    </div>
  );
}
