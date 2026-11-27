import { ActionLink } from '@/components/ui/ActionLink';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './ServiceDetail.module.css';

export type ServiceDetailGroup = {
  title: string;
  description: string;
  items: readonly string[];
};

type ServiceDetailProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  groups: readonly ServiceDetailGroup[];
  contactUrl: string;
};

export function ServiceDetail({ eyebrow, title, introduction, groups, contactUrl }: ServiceDetailProps) {
  return (
    <section className={styles.section} aria-labelledby="detail-title">
      <div className="container">
        <div className={styles.intro}>
          <div>
            <SectionEyebrow onLight>{eyebrow}</SectionEyebrow>
            <h2 id="detail-title">{title}</h2>
          </div>
          <p>{introduction}</p>
        </div>
        <div className={styles.groups}>
          {groups.map((group, index) => (
            <article className={styles.group} key={group.title}>
              <span className={styles.number}>{String(index + 1).padStart(2, '0')} /</span>
              <div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className={styles.cta}><ActionLink href={contactUrl}>Talk through a project</ActionLink></div>
      </div>
    </section>
  );
}
