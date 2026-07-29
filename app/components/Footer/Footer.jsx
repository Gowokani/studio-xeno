import styles from './Footer.module.css';

export default function Footer({ studio, socialLinks }) {
  const year = studio?.copyrightYear || 2025
  const name = studio?.name || 'Studio Xeno'
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLogo}>{name}</div>
      <div className={styles.footerCopy}>© {year} {name}. All rights reserved.</div>
      <div className={styles.footerLinks}>
        {socialLinks?.map((link) => (
          <a key={link.platform} href={link.url}>{link.platform}</a>
        ))}
        <a href="#contact">Contact</a>
      </div>
    </footer>
  );
}
