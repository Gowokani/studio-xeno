'use client';

import { useEffect, useRef } from 'react';
import Typewriter from '../Typewriter/Typewriter';
import styles from './Hero.module.css';

const defaultStudio = {
  statsProjectsDelivered: '120+',
  statsGlobalClients: '50+',
  statsYearsExperience: '6+',
  description: 'Game-ready assets. Cinematic VFX. Built for performance and impact.',
}

export default function Hero({ studio }) {
  const s = studio || defaultStudio
  const bgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      <div ref={bgRef} className={styles.heroBg}></div>
      <div className={styles.heroGrid}></div>
      <div className={styles.heroNoise}></div>
      <div className={styles.heroContent}>
        <Typewriter />
        <p className={styles.heroSub}>{s.description}</p>
        <div className={styles.heroCtas}>
          <a href="#portfolio" className="btn-primary">
            <span>View Work</span>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5h14M10 1l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a href="#contact" className="btn-secondary">
            <span>Start a Project</span>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5h14M10 1l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </div>
        <div className={styles.heroStats}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>{s.statsProjectsDelivered}</span>
            <span className={styles.statLabel}>Projects Delivered</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNum}>{s.statsGlobalClients}</span>
            <span className={styles.statLabel}>Global Clients</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNum}>{s.statsYearsExperience}</span>
            <span className={styles.statLabel}>Years Experience</span>
          </div>
        </div>
      </div>
      <div className={styles.heroScroll}>
        <div className={styles.scrollLine}></div>
        Scroll to explore
      </div>
    </section>
  );
}
