import React, { useState } from 'react';
import styles from './LiveStream.module.css';
import Navbar from '../Navbar/Navbar';
import Ticker from '../Ticker/Ticker';
import BroadcastStage from '../BroadcastStage/BroadcastStage';

// Put all 4 of your Cloudinary photo links on this single line
const PORTRAIT_IMAGES = { rambhaben: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635088/rambhaben_premchand_shah_ouixbm.jpg', kantilal: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/kantilal_premchand_shah_n66omo.jpg', jyoshna: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/jyoshna_chandrakant_shah_y4q15e.jpg', rajvi: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/rajvi_kirit_shah_typjbl.jpg' };

const REMEMBRANCE_PORTRAITS = [
  {
    id: 'kantilal',
    name: 'Kantilal',
    surname: 'PREMCHAND SHAH',
    image: PORTRAIT_IMAGES.kantilal,
    fallbackInitials: 'KS',
  },
  {
    id: 'jyoshna',
    name: 'Jyoshna',
    surname: 'CHANDRAKANT SHAH',
    image: PORTRAIT_IMAGES.jyoshna,
    fallbackInitials: 'JS',
  },
  {
    id: 'rajvi',
    name: 'Rajvi',
    surname: 'KIRIT SHAH',
    image: PORTRAIT_IMAGES.rajvi,
    fallbackInitials: 'RS',
  },
];

export default function LiveStream() {
  const [imgErrors, setImgErrors] = useState({});
  const [isLive, setIsLive] = useState(false);

  const handleImageError = (key) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className={styles.pageWrapper}>
      <Ticker />
      <Navbar isLive={isLive} />

      {/* 1. Celebration & All 4 Portraits Inside One Banner Container */}
      <section id="tribute-banner" className={styles.tributeSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.heroShowcase}>
            {/* Portrait 1 (Left): Rambhaben */}
            <div className={styles.featuredPortraitCard}>
              <div className={styles.portraitRing}>
                {!imgErrors.rambhaben ? (
                  <img
                    src={PORTRAIT_IMAGES.rambhaben}
                    alt="Rambhaben Premchand Shah"
                    className={styles.featuredPhoto}
                    onError={() => handleImageError('rambhaben')}
                  />
                ) : (
                  <div className={styles.photoFallback}>RPS</div>
                )}
              </div>
            </div>

            {/* Center: 100th Birthday & 30th Death Anniversary Details */}
            <div className={styles.heroCenterDetails}>
              <p className={styles.eyebrow}>Our Grandmother</p>
              <h1 className={styles.mainTitle}>Rambhaben</h1>
              <p className={styles.subName}>PREMCHAND SHAH</p>
              <p className={styles.celebratingLine}>IS CELEBRATING HER</p>

              <div className={styles.milestoneHeroBadge}>
                <span className={styles.bigNumber}>100<sup>th</sup></span>
                <span className={styles.scriptWord}>Birthday</span>
              </div>

              <p className={styles.motto}>A CENTURY OF LOVE, STRENGTH AND INSPIRATION</p>

              <div className={styles.andSeparator}>
                <span className={styles.andLine} />
                <span className={styles.andText}>AND</span>
                <span className={styles.andLine} />
              </div>

              <div className={styles.remembranceRow}>
                <div className={styles.remembranceLeft}>
                  <span className={styles.remembranceLabel}>Remembering</span>
                  <h2 className={styles.kantiTitle}>Kanti’s</h2>
                  <span className={styles.subNameSmall}>PREMCHAND SHAH</span>
                </div>
                <div className={styles.remembranceDivider} />
                <div className={styles.remembranceRight}>
                  <span className={styles.remembranceLabel}>on his</span>
                  <div className={styles.thirtyBadge}>
                    <span className={styles.thirtyNumber}>30<sup>th</sup></span>
                    <span className={styles.anniversaryText}>Death Anniversary</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Portraits 2–4 (Right): Kantilal, Jyoshna & Rajvi */}
            <div className={styles.sidePortraitsColumn}>
              <span className={styles.sideColumnLabel}>In Loving Memory</span>
              <div className={styles.sidePortraitsList}>
                {REMEMBRANCE_PORTRAITS.map((person) => (
                  <div key={person.id} className={styles.miniPortraitCard}>
                    <div className={styles.miniPhotoWrapper}>
                      {!imgErrors[person.id] ? (
                        <img
                          src={person.image}
                          alt={`${person.name} ${person.surname}`}
                          className={styles.miniPhoto}
                          onError={() => handleImageError(person.id)}
                        />
                      ) : (
                        <div className={styles.miniPhotoFallback}>{person.fallbackInitials}</div>
                      )}
                    </div>
                    <div className={styles.miniPortraitInfo}>
                      <h3 className={styles.miniName}>{person.name}</h3>
                      <p className={styles.miniSurname}>{person.surname}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Stream Countdown + Waiting Screen / Active YouTube Live */}
      <BroadcastStage onLiveStatusChange={setIsLive} />
    </div>
  );
}