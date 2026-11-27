import styles from './SectionEyebrow.module.css';
import type { ReactNode } from 'react';

type SectionEyebrowProps = {
  children: ReactNode;
  onLight?: boolean;
};

export function SectionEyebrow({ children, onLight = false }: SectionEyebrowProps) {
  return (
    <p className={`${styles.eyebrow} ${onLight ? styles.onLight : ''}`}>
      {children}
    </p>
  );
}
