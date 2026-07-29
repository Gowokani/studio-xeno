'use client';

import { useState, useEffect } from 'react';
import styles from './Typewriter.module.css';

const FULL_TEXT = "We Build Worlds. You Tell Stories";
const ACCENT_START = 9;
const ACCENT_END = 16;

export default function Typewriter() {
  const [pos, setPos] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    if (pos < FULL_TEXT.length) {
      const t = setTimeout(() => setPos(p => p + 1), 120);
      return () => clearTimeout(t);
    }
  }, [pos]);

  useEffect(() => {
    const id = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(id);
  }, []);

  const before = FULL_TEXT.slice(0, Math.min(pos, ACCENT_START));
  const accent = FULL_TEXT.slice(ACCENT_START, Math.min(pos, ACCENT_END));
  const after = FULL_TEXT.slice(ACCENT_END, pos);
  const done = pos >= FULL_TEXT.length;

  return (
    <h1 className={styles.heading}>
      {before}
      {accent && <span className={styles.accent}>{accent}</span>}
      {after}
      <span className={`${styles.cursor}${cursorVisible ? '' : ` ${styles.hidden}`}${done ? ` ${styles.done}` : ''}`}>_</span>
    </h1>
  );
}
