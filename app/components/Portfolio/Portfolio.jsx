'use client';

import { useState } from 'react';
import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import PortfolioModal from './PortfolioModal';
import styles from './Portfolio.module.css';

const defaultProjects = [
  {
    id: 'project-01',
    category: 'game',
    label: 'Game Asset',
    title: 'Nexus Station',
    toolsDisplay: 'Blender · Unreal Engine · Substance',
    bgClass: styles.p1,
  },
  {
    id: 'project-02',
    category: 'vfx',
    label: 'VFX Shot',
    title: 'Ignition Sequence',
    toolsDisplay: 'Houdini · Nuke · After Effects',
    bgClass: styles.p2,
  },
  {
    id: 'project-03',
    category: 'cinematic',
    label: 'Cinematic',
    title: 'Eclipse Protocol',
    toolsDisplay: 'Cinema 4D · Octane · DaVinci',
    bgClass: styles.p3,
  },
  {
    id: 'project-04',
    category: 'game',
    label: 'Game Asset',
    title: 'Void Citadel',
    toolsDisplay: 'ZBrush · Maya · Unreal Engine',
    bgClass: styles.p4,
  },
  {
    id: 'project-05',
    category: 'vfx',
    label: 'VFX Shot',
    title: 'Orbital Decay',
    toolsDisplay: 'Houdini · Mantra · Nuke',
    bgClass: styles.p5,
  },
  {
    id: 'project-06',
    category: 'cinematic',
    label: 'Cinematic',
    title: 'Aurum City',
    toolsDisplay: 'Blender · Cycles · Davinci',
    bgClass: styles.p6,
  },
];

const projectBgClasses = {
  'project-01': styles.p1,
  'project-02': styles.p2,
  'project-03': styles.p3,
  'project-04': styles.p4,
  'project-05': styles.p5,
  'project-06': styles.p6,
}

const projectSvgs = {
  'project-01': (
    <svg className={styles.geoShape} width="180" height="180" viewBox="0 0 180 180">
      <polygon points="90,10 170,50 170,130 90,170 10,130 10,50" fill="none" stroke="rgba(41,121,255,0.6)" strokeWidth="1"/>
      <polygon points="90,30 150,60 150,120 90,150 30,120 30,60" fill="none" stroke="rgba(0,229,255,0.4)" strokeWidth="1"/>
      <circle cx="90" cy="90" r="20" fill="none" stroke="rgba(124,77,255,0.6)" strokeWidth="1"/>
    </svg>
  ),
  'project-02': (
    <svg className={styles.geoShape} width="160" height="160" viewBox="0 0 160 160">
      <rect x="20" y="20" width="120" height="120" fill="none" stroke="rgba(0,229,255,0.5)" strokeWidth="1" transform="rotate(20 80 80)"/>
      <rect x="35" y="35" width="90" height="90" fill="none" stroke="rgba(41,121,255,0.4)" strokeWidth="1" transform="rotate(45 80 80)"/>
      <circle cx="80" cy="80" r="15" fill="rgba(0,229,255,0.2)" stroke="rgba(0,229,255,0.6)" strokeWidth="1"/>
    </svg>
  ),
  'project-03': (
    <svg className={styles.geoShape} width="160" height="160" viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,80,80,0.5)" strokeWidth="1"/>
      <circle cx="80" cy="80" r="40" fill="none" stroke="rgba(255,120,60,0.4)" strokeWidth="1" strokeDasharray="4 4"/>
      <line x1="80" y1="20" x2="80" y2="140" stroke="rgba(255,80,80,0.3)" strokeWidth="1"/>
      <line x1="20" y1="80" x2="140" y2="80" stroke="rgba(255,80,80,0.3)" strokeWidth="1"/>
    </svg>
  ),
  'project-04': (
    <svg className={styles.geoShape} width="160" height="160" viewBox="0 0 160 160">
      <polygon points="80,15 145,55 145,105 80,145 15,105 15,55" fill="rgba(124,77,255,0.1)" stroke="rgba(124,77,255,0.6)" strokeWidth="1"/>
      <polygon points="80,35 125,60 125,100 80,125 35,100 35,60" fill="none" stroke="rgba(41,121,255,0.4)" strokeWidth="1"/>
    </svg>
  ),
  'project-05': (
    <svg className={styles.geoShape} width="160" height="160" viewBox="0 0 160 160">
      <ellipse cx="80" cy="80" rx="65" ry="25" fill="none" stroke="rgba(0,229,255,0.5)" strokeWidth="1"/>
      <ellipse cx="80" cy="80" rx="25" ry="65" fill="none" stroke="rgba(41,121,255,0.4)" strokeWidth="1"/>
      <circle cx="80" cy="80" r="12" fill="rgba(0,229,255,0.3)" stroke="rgba(0,229,255,0.7)" strokeWidth="1.5"/>
    </svg>
  ),
  'project-06': (
    <svg className={styles.geoShape} width="160" height="160" viewBox="0 0 160 160">
      <rect x="25" y="25" width="110" height="110" fill="none" stroke="rgba(200,180,80,0.5)" strokeWidth="1"/>
      <rect x="45" y="45" width="70" height="70" fill="none" stroke="rgba(200,160,60,0.4)" strokeWidth="1" transform="rotate(45 80 80)"/>
      <rect x="65" y="65" width="30" height="30" fill="rgba(200,180,80,0.15)" stroke="rgba(200,180,80,0.6)" strokeWidth="1"/>
    </svg>
  ),
}

export default function Portfolio({ projects }) {
  const ref = useScrollReveal();
  const [filter, setFilter] = useState('all');
  const [modalProjectSlug, setModalProjectSlug] = useState(null);

  const handleFilter = (cat) => setFilter(cat);

  const items = projects || defaultProjects

  const filteredItems = filter === 'all'
    ? items
    : items.filter((item) => (item.category || item.cat) === filter);

  return (
    <>
      <section id="portfolio" className={styles.portfolio} ref={ref}>
        <div className={`${styles.portfolioHeader} reveal`}>
          <div className="section-label">Selected Work</div>
          <h2 className="section-title">Our <span className="glow">Portfolio</span></h2>
        </div>
        <div className={`${styles.filterBar} reveal`}>
          {[
            { label: 'All Work', value: 'all' },
            { label: 'Game Assets', value: 'game' },
            { label: 'VFX Shots', value: 'vfx' },
            { label: 'Cinematics', value: 'cinematic' },
          ].map((f) => (
            <button
              key={f.value}
              className={`${styles.filterBtn} filter-btn ${filter === f.value ? styles.filterBtnActive : ''}`}
              onClick={() => handleFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className={styles.portfolioGrid}>
          {filteredItems.map((item, i) => (
            <div
              key={item.slug || item.id}
              className={`${styles.portfolioItem} portfolio-item reveal ${i > 0 ? `reveal-delay-${Math.min(i, 2)}` : ''}`}
              onClick={() => setModalProjectSlug(item.slug || item.id)}
            >
              <div className={`${styles.portfolioPlaceholder} ${projectBgClasses[item.slug || item.id] || styles.p1}`}>
                <div className={styles.portfolioVisual}>{projectSvgs[item.slug || item.id]}</div>
              </div>
              <div className={styles.portfolioOverlay}>
                <div className={styles.portfolioCat}>{item.label}</div>
                <div className={styles.portfolioTitle}>{item.title}</div>
                <div className={styles.portfolioTools}>{item.toolsDisplay}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <PortfolioModal projectId={modalProjectSlug} onClose={() => setModalProjectSlug(null)} />
    </>
  );
}
