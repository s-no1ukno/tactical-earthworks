import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './ActionLink.module.css';

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  appearance?: 'filled' | 'underlined';
};

export function ActionLink({ href, children, appearance = 'filled' }: ActionLinkProps) {
  return (
    <Link href={href} className={appearance === 'filled' ? styles.filled : styles.underlined}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
