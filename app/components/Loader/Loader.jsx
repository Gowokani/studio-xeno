'use client';

import { useState, useEffect } from 'react';
import styles from './Loader.module.css';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`${styles.loader} ${hidden ? styles.hidden : ''}`}>
      <div className={styles.loaderLogo}>STUDIO XENO</div>
      <div className={styles.loaderBarWrap}>
        <div className={styles.loaderBar}></div>
      </div>
      <div className={styles.loaderSub}>Initializing Experience</div>
    </div>
  );
}
