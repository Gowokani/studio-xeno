'use client';

import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './Services.module.css';

const defaultServices = [
  {
    icon: '🎮',
    label: '01 / Game Development',
    name: 'Game Assets',
    desc: 'Production-grade 3D assets, characters, props, and environments — optimized and engine-ready for Unreal Engine and Unity. Built to spec, built to perform.',
    tags: ['Unreal Engine', 'Unity', 'Characters', 'Environments', 'Modular Kits'],
  },
  {
    icon: '🎬',
    label: '02 / Film & VFX',
    name: 'VFX for Film',
    desc: 'Cinematic-grade visual effects — explosions, simulations, seamless CGI integration, and compositing. We make the impossible look inevitable.',
    tags: ['Houdini', 'Compositing', 'CGI Integration', 'Simulations'],
  },
  {
    icon: '✦',
    label: '03 / Creative Visuals',
    name: 'Artist Creative',
    desc: 'Experimental visuals and stylized renders for music artists, visual storytellers, and independent creators pushing the edge of what\'s possible.',
    tags: ['Music Visuals', 'Stylized Renders', 'Experimental', 'Blender'],
  },
];

export default function Services({ services }) {
  const ref = useScrollReveal();

  return (
    <section id="services" className={`${styles.services} scanline-section`} ref={ref}>
      <div className={`${styles.servicesHeader} reveal`}>
        <div className="section-label">What We Do</div>
        <h2 className="section-title">Our <span className="glow">Services</span></h2>
        <p className={styles.servicesHeaderDesc}>From concept to delivery — we craft the visuals that define your world.</p>
      </div>
      <div className={styles.servicesGrid}>
        {(services || defaultServices).map((s, i) => {
          const tags = typeof s.tags === 'string' ? JSON.parse(s.tags) : s.tags
          return (
          <div key={i} className={`${styles.serviceCard} service-card reveal ${i > 0 ? `reveal-delay-${i + 1}` : ''}`}>
            <div className={styles.serviceIcon}>{s.icon}</div>
            <div className={styles.serviceNum}>{s.label}</div>
            <div className={styles.serviceName}>{s.name}</div>
            <p className={styles.serviceDesc}>{s.desc}</p>
            <div className={styles.serviceTags}>
              {tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <a href="#contact" className={styles.serviceCta}>Request Quote <span>→</span></a>
          </div>
          )
        })}
      </div>
    </section>
  );
}
