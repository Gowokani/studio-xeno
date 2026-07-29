'use client';

import { useState, useEffect, useCallback } from 'react';
import { projects } from '@/app/data/projects';
import styles from './Portfolio.module.css';

export default function PortfolioModal({ projectId, onClose }) {
  const project = projectId ? projects[projectId] : null;

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, handleKeyDown]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!project) return null;

  return (
    <div
      className={`${styles.modalOverlay} ${projectId ? styles.modalOverlayOpen : ''}`}
      onClick={handleOverlayClick}
    >
      <div className={styles.modal}>
        <button className={styles.modalClose} onClick={onClose}>✕</button>
        <div className={styles.modalCat}>{project.cat}</div>
        <div className={styles.modalTitle}>{project.title}</div>
        <div className={styles.modalVisual} style={{ background: 'linear-gradient(135deg,#060618,#0d0d2e)' }}>
          <span style={{ fontSize: '72px', position: 'relative', zIndex: 1 }}>{project.emoji}</span>
        </div>
        <div className={styles.modalSection}>
          <h4 className={styles.modalSectionTitle}>Project Overview</h4>
          <p className={styles.modalSectionText}>{project.desc}</p>
        </div>
        <div className={styles.modalSection}>
          <h4 className={styles.modalSectionTitle}>Tools Used</h4>
          <div className={styles.toolBadges}>
            {project.tools.map((tool) => (
              <span key={tool} className={styles.toolBadge}>{tool}</span>
            ))}
          </div>
        </div>
        <div className={styles.modalSection}>
          <h4 className={styles.modalSectionTitle}>Production Breakdown</h4>
          <p className={styles.modalSectionText}>{project.breakdown}</p>
        </div>
        <div className={styles.modalCta}>
          <a href="#contact" onClick={onClose} className="btn-primary">Start a Similar Project →</a>
        </div>
      </div>
    </div>
  );
}
