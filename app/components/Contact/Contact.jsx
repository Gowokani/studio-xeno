'use client';

import { useState, useRef } from 'react';
import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './Contact.module.css';

export default function Contact() {
  const ref = useScrollReveal();
  const formRef = useRef(null);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      projectType: form.projectType.value,
      budgetRange: form.budgetRange.value,
      message: form.message.value,
    };

    setSubmitting(true);
    setNote('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setNote("✓ Message sent. We'll be in touch within 24 hours.");
        form.reset();
      } else {
        const err = await res.json();
        setNote(`✗ ${err.error || 'Something went wrong.'}`);
      }
    } catch {
      setNote('✗ Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={styles.contactInfo}>
        <div className="section-label reveal">Get in Touch</div>
        <h2 className="reveal">Let&apos;s Build <span className={styles.contactTitleGlow}>Together</span></h2>
        <p className="reveal" style={{ marginTop: '16px' }}>Ready to start your project? Drop us a message and we&apos;ll get back to you within 24 hours with a tailored approach.</p>
        <div className="reveal">
          <div className={styles.contactDetail}>
            <span className={styles.contactDetailIcon}>✉</span>
            <a href="mailto:hello@studioxeno.com">hello@studioxeno.com</a>
          </div>
          <div className={styles.contactDetail}>
            <span className={styles.contactDetailIcon}>📍</span>
            <span>Worldwide — Remote First</span>
          </div>
          <div className={styles.contactDetail}>
            <span className={styles.contactDetailIcon}>⏱</span>
            <span>Response within 24 hours</span>
          </div>
        </div>
        <div className={`${styles.socialLinks} reveal`}>
          <a href="#" className={styles.socialLink} title="Instagram">◈</a>
          <a href="#" className={styles.socialLink} title="Behance">◆</a>
          <a href="#" className={styles.socialLink} title="LinkedIn">▣</a>
          <a href="#" className={styles.socialLink} title="ArtStation">◉</a>
        </div>
      </div>
      <div>
        <form className={styles.contactForm} onSubmit={handleSubmit} ref={formRef}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Your Name</label>
              <input type="text" name="name" placeholder="Studio Xeno " required />
            </div>
            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input type="email" name="email" placeholder="xeno@studio.com" required />
            </div>
          </div>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Project Type</label>
              <select name="projectType" defaultValue="" required>
                <option value="" disabled>Select a category</option>
                <option value="Game Assets">Game Assets</option>
                <option value="VFX for Film">VFX for Film</option>
                <option value="Creative / Artist">Creative / Artist</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Budget Range</label>
              <select name="budgetRange" defaultValue="">
                <option value="" disabled>Estimated budget</option>
                <option value="Under $1,000">Under $1,000</option>
                <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                <option value="$15,000+">$15,000+</option>
              </select>
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>Tell Us About Your Project</label>
            <textarea name="message" placeholder="Describe your project, timeline, and any references you have in mind…"></textarea>
          </div>
          <button type="submit" className={styles.formSubmit} disabled={submitting}>{submitting ? 'Sending...' : 'Send Message →'}</button>
          {note && <div className={styles.formNote}>{note}</div>}
        </form>
      </div>
    </section>
  );
}
