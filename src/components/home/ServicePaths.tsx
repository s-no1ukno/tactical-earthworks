'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { servicePaths, type ServicePathKey } from '@/content/services';
import { ActionLink } from '@/components/ui/ActionLink';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './ServicePaths.module.css';

const pathOrder: ServicePathKey[] = ['commercial', 'residential'];

export function ServicePaths() {
  const [activePath, setActivePath] = useState<ServicePathKey>('commercial');
  const tabRefs = useRef<Record<ServicePathKey, HTMLButtonElement | null>>({ commercial: null, residential: null });

  function changeTabFromKeyboard(event: KeyboardEvent<HTMLButtonElement>, current: ServicePathKey) {
    let next: ServicePathKey;
    if (event.key === 'Home') next = pathOrder[0];
    else if (event.key === 'End') next = pathOrder[pathOrder.length - 1];
    else if (event.key === 'ArrowRight') next = current === 'commercial' ? 'residential' : 'commercial';
    else if (event.key === 'ArrowLeft') next = current === 'commercial' ? 'residential' : 'commercial';
    else return;

    event.preventDefault();
    setActivePath(next);
    tabRefs.current[next]?.focus();
  }

  const active = servicePaths[activePath];

  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.header}>
          <div>
            <SectionEyebrow>The work</SectionEyebrow>
            <h2 id="services-title">Different projects.<br />Same standards.</h2>
          </div>
          <p>Some jobs are part of a much bigger construction schedule. Others are right outside your front door.</p>
        </div>
        <div role="tablist" aria-label="Choose a service pathway" className={styles.tabs}>
          {pathOrder.map((path) => {
            const item = servicePaths[path];
            return (
              <button
                key={path}
                ref={(element) => { tabRefs.current[path] = element; }}
                type="button"
                role="tab"
                id={`tab-${path}`}
                aria-controls={`panel-${path}`}
                aria-selected={activePath === path}
                tabIndex={activePath === path ? 0 : -1}
                onClick={() => setActivePath(path)}
                onKeyDown={(event) => changeTabFromKeyboard(event, path)}
                className={`${styles.tab} ${activePath === path ? styles.active : ''}`}
              >
                <span className={styles.tabEyebrow}>{item.eyebrow}</span>
                <strong>{item.label}<span className={styles.tabArrow} aria-hidden="true">↗</span></strong>
              </button>
            );
          })}
        </div>
        <div id={`panel-${activePath}`} role="tabpanel" aria-labelledby={`tab-${activePath}`} className={styles.panel}>
          <div>
            <h3>{active.heading}</h3>
            <p>{active.description}</p>
            <div className={styles.actions}>
              <ActionLink href={active.detailsUrl} appearance="underlined">Explore these services</ActionLink>
              <ActionLink href={active.contactUrl} appearance="underlined">{active.contactLabel}</ActionLink>
            </div>
          </div>
          <ul className={styles.list}>
            {active.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
