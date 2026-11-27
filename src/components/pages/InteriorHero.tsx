import { ActionLink } from '@/components/ui/ActionLink';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './InteriorHero.module.css';

type InteriorHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionUrl?: string;
};

export function InteriorHero({ eyebrow, title, description, actionLabel, actionUrl }: InteriorHeroProps) {
  return (
    <header className={styles.hero}>
      <div className="container">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
        {actionLabel && actionUrl && <div className={styles.action}><ActionLink href={actionUrl}>{actionLabel}</ActionLink></div>}
      </div>
    </header>
  );
}
