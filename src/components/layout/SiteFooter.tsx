import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <Link href="/" aria-label={`${site.name}, home`}>
            <Image src={site.logoPath} alt={site.name} width={1791} height={500} className={styles.logo} />
          </Link>
          <small>{site.location} · {site.serviceArea}</small>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/about">Our Story</Link>
          <Link href="/contractors">Contractors</Link>
          <Link href="/residential">Driveways</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
