'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import styles from './SiteHeader.module.css';

const navigation = [
  { label: 'Our Story', href: '/#story' },
  { label: 'The Founders', href: '/#people' },
  { label: 'What We Do', href: '/#services' },
  { label: 'Our Standards', href: '/#standards' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Support keyboard users who dismiss a menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.brand} href="/" aria-label={`${site.name}, home`} onClick={() => setMenuOpen(false)}>
          <Image
            src={site.logoPath}
            alt={site.name}
            width={1791}
            height={500}
            className={styles.logo}
            priority
          />
        </Link>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <Link href={href} key={href}>{label}</Link>
          ))}
          <Link href="/contact" className={styles.desktopAction}>Discuss a Project <span aria-hidden="true">↗</span></Link>
        </nav>
        <button
          type="button"
          className={styles.mobileButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Mobile navigation">
          {navigation.map(({ href, label }) => (
            <Link href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</Link>
          ))}
          <Link href="/contact" onClick={() => setMenuOpen(false)}>Discuss a Project ↗</Link>
        </nav>
      )}
    </header>
  );
}
