import React from 'react';
import styles from './Ticker.module.css';

const ANNOUNCEMENTS = [
  'Celebrating Our Grandmother Rambhaben Premchand Shah’s 100th Birthday — A Century of Love, Strength & Inspiration',
  'In Loving Remembrance of Kanti Premchand Shah on his 30th Death Anniversary',
  'Live Broadcast from The Encore Hotel, Nakuru, Kenya • Sunday, 20th December 2026 • 10:00 AM Onwards',
  'Hosted with love by Chandni, Kirit, Ashok, Anand & Akash',
];

export default function Ticker({ items = ANNOUNCEMENTS }) {
  return (
    <div className={styles.tickerBar} role="region" aria-label="Celebration and remembrance announcements">

      <div className={styles.marqueeViewport}>
        <div className={styles.marqueeTrack}>
          {/* Duplicated list creates a seamless infinite scroll loop */}
          {[...items, ...items].map((text, index) => (
            <span key={index} className={styles.tickerItem}>
              <span className={styles.ornament} aria-hidden="true">✦</span>
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}