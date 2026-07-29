'use client';

import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './Process.module.css';

const defaultSteps = [
  { num: 1, icon: '💡', title: 'Concept & Brief', desc: 'We align on vision, scope, and technical requirements. Every detail captured, nothing left to chance.' },
  { num: 2, icon: '⚡', title: 'Production', desc: 'Our team goes deep — modeling, simulation, rendering. Built with craft and driven by the brief.' },
  { num: 3, icon: '🔄', title: 'Review & Iteration', desc: 'Two structured revision rounds ensure the output meets your exact vision — no surprises at delivery.' },
  { num: 4, icon: '✓', title: 'Final Delivery', desc: 'Clean, organized, format-ready deliverables. Assets that work right out of the box, every time.' },
];

export default function Process({ steps }) {
  const ref = useScrollReveal();

  return (
    <section id="process" className={styles.process} ref={ref}>
      <div className={`${styles.processHeader} reveal`}>
        <div className="section-label">How We Work</div>
        <h2 className="section-title">Our <span className="glow">Process</span></h2>
        <p className={styles.processHeaderDesc}>A streamlined workflow built for speed, precision, and creative excellence.</p>
      </div>
      <div className={styles.processTrack}>
        {(steps || defaultSteps).map((step, i) => (
          <div key={step.sortOrder || step.num || i} className={`${styles.processStep} reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}>
            <div className={styles.processDot}>
              <span className={styles.processNum}>{step.sortOrder || step.num || i + 1}</span>
              {step.icon}
            </div>
            <div className={styles.processStepTitle}>{step.title}</div>
            <p className={styles.processStepDesc}>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
