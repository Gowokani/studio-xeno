'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const defaultLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ links }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="navbar">
        <a href="#" className={styles.navLogo}>STUDIO XENO</a>
        <ul className={styles.navLinks}>
          {(links || defaultLinks).map((link) => (
            <li key={link.label}><a href={link.href} className={`${styles.navLink} ${link.isCta ? styles.navCta : ''}`}>{link.label}</a></li>
          ))}
        </ul>
        <button className={styles.hamburger} onClick={toggleMenu} aria-label="Menu">
          {menuOpen ? '✕' : (
            <>
              <span></span>
              <span></span>
              <span></span>
            </>
          )}
        </button>
      </nav>
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {(links || defaultLinks).map((link) => (
          <a key={link.label} href={link.href} onClick={closeMenu}>{link.label}{link.isCta ? ' →' : ''}</a>
        ))}
      </div>
    </>
  );
}
