'use client';

import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './CTASection.module.css';

export default function CTASection() {
  const ref = useScrollReveal();

  return (
    <section id="cta-section" className={styles.ctaSection} ref={ref}>
      <div className={styles.ctaBg}></div>
      <div className={styles.ctaContent}>
        <h2 className={`${styles.ctaTitle} reveal`}>
          Ready to Build<br />
          <span className={styles.ctaTitleGlow}>Your World?</span>
        </h2>
        <p className={`${styles.ctaSub} reveal`}>Let&apos;s collaborate on your next game, film, or creative project. We&apos;re ready when you are.</p>
        <div className={`${styles.ctaButtons} reveal`}>
          <a href="#contact" className="btn-primary">Start a Project →</a>
          <a href="#contact" className="btn-secondary">Get a Free Quote</a>
        </div>
      </div>
    </section>
  );
}
