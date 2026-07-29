'use client';

import { useState, useEffect } from 'react';
import { useScrollReveal } from '@/app/hooks/useScrollReveal';
import styles from './Showreel.module.css';

function getYoutubeId(url) {
  if (!url) return ''
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/)
  return match ? match[1] : ''
}

function getYoutubeEmbedUrl(url) {
  const id = getYoutubeId(url)
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : ''
}

function getYoutubeThumbnail(url) {
  const id = getYoutubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : ''
}

export default function Showreel({ studio: initialStudio }) {
  const ref = useScrollReveal();
  const [playing, setPlaying] = useState(false);
  const [studio, setStudio] = useState(initialStudio)
  const [thumbError, setThumbError] = useState(false)

  useEffect(() => {
    if (!studio?.showreelVideoUrl) {
      fetch('/api/admin/studio')
        .then((r) => r.json())
        .then((data) => {
          if (data?.showreelVideoUrl) setStudio(data)
        })
        .catch(() => {})
    }
  }, [])

  const embedUrl = getYoutubeEmbedUrl(studio?.showreelVideoUrl)
  const thumbUrl = getYoutubeThumbnail(studio?.showreelVideoUrl)

  return (
    <section id="showreel" className={`${styles.showreel} scanline-section`} ref={ref}>
      <div className={styles.showreelBg}></div>
      <div className={styles.showreelContent}>
        <div className={`section-label ${styles.showreelLabel} reveal`}>{studio?.showreelLabel || 'Studio Reel 2025'}</div>
        <h2 className={`${styles.showreelTitle} reveal`}>{studio?.name || 'STUDIO XENO'}<br />Showreel</h2>
        <div className={`${styles.videoWrapper} reveal`} style={thumbUrl && !thumbError && !playing ? { backgroundImage: `url(${thumbUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
          <div className={styles.videoGlow}></div>
          <div className={styles.videoScanLines}></div>
          {!playing ? (
            <button className={styles.playBtn} onClick={() => setPlaying(true)}>
              <div className={styles.playCircle}>
                <div className={styles.playTriangle}></div>
              </div>
              <div className={styles.playLabel}>Watch Showreel — {studio?.showreelDuration || '02:47'}</div>
            </button>
          ) : embedUrl ? (
            <iframe
              src={embedUrl}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
              allow="autoplay; fullscreen"
              allowFullScreen
              onError={() => setThumbError(true)}
            />
          ) : null}
          {thumbUrl && !playing && (
            <img
              src={thumbUrl}
              onError={() => setThumbError(true)}
              style={{ display: 'none' }}
              alt=""
            />
          )}
        </div>
        <p className={`${styles.showreelDesc} reveal`}>See the full scope of our work — game assets, VFX, and cinematic visuals.</p>
        <div className="reveal">
          <a href="#contact" className="btn-primary">Let&apos;s Create Something →</a>
        </div>
      </div>
    </section>
  );
}
