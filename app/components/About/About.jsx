'use client';

import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './About.module.css';

const defaultStrengths = [
  { icon: '⚡', title: 'Technical Excellence', sub: 'Blender, Houdini, Unreal, ZBrush, Nuke' },
  { icon: '🚀', title: 'Studio Speed', sub: 'Production timelines that match real deadlines' },
  { icon: '🎨', title: 'Creative Direction', sub: 'Stylized to photorealistic, we own the full range' },
  { icon: '🌐', title: 'Global Clients', sub: 'Indie studios to international productions' },
];

export default function About({ strengths }) {
  const ref = useScrollReveal();

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={styles.aboutVisual}>
        <div className={styles.aboutVisualBg}></div>
        <div className={styles.aboutOrb}></div>
      </div>
      <div className={styles.aboutContent}>
        <div className="section-label reveal">Who We Are</div>
        <h2 className="section-title reveal">About <span className="glow">XENO</span></h2>
        <p className={`${styles.aboutBody} reveal`}>
          STUDIO XENO is a creative studio <strong>bridging game development and cinematic storytelling</strong> through cutting-edge visuals. We&apos;re a team of technical artists, VFX supervisors, and world-builders who believe every project deserves <strong>premium execution</strong> — regardless of scale.
        </p>
        <div className={`${styles.aboutStrengths} reveal`}>
          {(strengths || defaultStrengths).map((s) => (
            <div key={s.title} className={styles.strengthItem}>
              <div className={styles.strengthIcon}>{s.icon}</div>
              <div className={styles.strengthTitle}>{s.title}</div>
              <div className={styles.strengthSub}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
