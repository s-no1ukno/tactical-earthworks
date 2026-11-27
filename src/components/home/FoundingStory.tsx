import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './FoundingStory.module.css';

export function FoundingStory() {
  return (
    <section id="story" className={styles.section} aria-labelledby="story-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionEyebrow onLight>Why we started</SectionEyebrow>
          <h2 id="story-title">We got tired of the <span>shortcuts.</span></h2>
          <p className={styles.lede}>Not tired of construction. Tired of watching good work get compromised for the wrong reasons.</p>
        </div>
        <div className={styles.story}>
          <p>Adam and I have known each other for six years. We spent most of those years working alongside one another, and we kept running into the same problem.</p>
          <p>We&apos;d be pushed to save a few dollars by cutting a corner—even when we knew what that meant for the finished product. We weren&apos;t against making smart decisions or running a profitable job. We were against doing work we couldn&apos;t stand behind.</p>
          <blockquote>
            “Tripping over a dollar to pick up a dime.”
            <span>We said it more times than we can count.</span>
          </blockquote>
          <p>Eventually, talking about the way things ought to be wasn&apos;t enough. We started Tactical Earthworks so we could build a company around those standards instead.</p>
          <p>Be honest with people. Know the work. Take pride in it. And when doing the right thing costs more than taking the easy way out, do it anyway.</p>
        </div>
      </div>
    </section>
  );
}
