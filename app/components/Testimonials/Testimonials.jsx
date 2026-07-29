'use client';

import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './Testimonials.module.css';

const defaultTestimonials = [
  {
    stars: '★★★★★',
    text: '"STUDIO XENO delivered assets that looked straight out of an AAA title. The level of polish and the speed of turnaround were unlike anything we\'d experienced with other studios."',
    avatarLetter: 'M',
    authorName: 'Marcus Holt',
    authorRole: 'Lead Dev · Ironfall Games',
  },
  {
    stars: '★★★★★',
    text: '"The VFX shots they produced for our short film were genuinely indistinguishable from productions with 10x our budget. Insane value and creative input throughout."',
    avatarLetter: 'S',
    authorName: 'Sofia Reyes',
    authorRole: 'Director · Lux Films',
  },
  {
    stars: '★★★★★',
    text: '"They took my visual concept and turned it into something I couldn\'t have dreamed up myself. The music visuals they created went viral within 48 hours of release."',
    avatarLetter: 'K',
    authorName: 'KYLIX',
    authorRole: 'Electronic Artist',
  },
];

const defaultClients = ['IRONFALL', 'LUX FILMS', 'NOVA STUDIO', 'ARCANE CO', 'VOID LABS', 'PULSE MEDIA'];

export default function Testimonials({ testimonials, clients }) {
  const ref = useScrollReveal();

  return (
    <section id="testimonials" className={styles.testimonials} ref={ref}>
      <div className={`${styles.testimonialsHeader} reveal`}>
        <div className="section-label" style={{ justifyContent: 'center' }}>What Clients Say</div>
        <h2 className="section-title">Social <span className="glow">Proof</span></h2>
      </div>
      <div className={styles.testimonialsGrid}>
        {(testimonials || defaultTestimonials).map((t, i) => (
          <div key={i} className={`${styles.testimonialCard} reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}>
            <div className={styles.testimonialStars}>{t.stars}</div>
            <p className={styles.testimonialText}>{t.text}</p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorAvatar}>{t.avatarLetter || t.avatar}</div>
              <div>
                <div className={styles.authorName}>{t.authorName || t.name}</div>
                <div className={styles.authorRole}>{t.authorRole || t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={`${styles.clientsBar} reveal`}>
        <div className={styles.clientsLabel}>Trusted by creators &amp; developers worldwide</div>
        <div className={styles.clientsLogos}>
          {(clients || defaultClients).map((client) => {
            const name = typeof client === 'string' ? client : client.name
            return (
            <div key={name} className={styles.clientLogo}>{name}</div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
