import React, { useState, useEffect } from 'react';
import styles from './LiveStream.module.css';

// Cloudinary image URLs (with Premchand Depar Shah placeholder if needed)
const PORTRAIT_IMAGES = {
  rambhaben: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635088/rambhaben_premchand_shah_ouixbm.jpg',
  premchand: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/premchand_depar_shah.jpg', // Update if you upload to Cloudinary
  kantilal: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/kantilal_premchand_shah_n66omo.jpg',
  jyoshna: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/jyoshna_chandrakant_shah_y4q15e.jpg',
  rajvi: 'https://res.cloudinary.com/dxgkcyfrl/image/upload/v1796635084/rajvi_kirit_shah_typjbl.jpg',
};

// Sunday 20 December 2026, 10:00 EAT (UTC+3)
const EVENT_START = new Date('2026-12-20T10:00:00+03:00').getTime();

// Paste YouTube embed URL here on the day: "https://www.youtube.com/embed/VIDEO_ID"
const STREAM_EMBED_URL = '';

const MEMORY_PORTRAITS = [
  {
    id: 'premchand',
    name: 'Premchand Depar Shah',
    alt: 'Painted portrait of Premchand Depar Shah',
    image: PORTRAIT_IMAGES.premchand,
    width: 1067,
    height: 1400,
    ratio: 0.7621,
    breakAfter: false,
  },
  {
    id: 'kantilal',
    name: 'Kantilal Premchand Shah',
    alt: 'Portrait of Kantilal Premchand Shah',
    image: PORTRAIT_IMAGES.kantilal,
    width: 896,
    height: 1200,
    ratio: 0.7467,
    breakAfter: true,
  },
  {
    id: 'jyoshna',
    name: 'Jyoshna Chandrakant Shah',
    alt: 'Portrait of Jyoshna Chandrakant Shah',
    image: PORTRAIT_IMAGES.jyoshna,
    width: 1200,
    height: 896,
    ratio: 1.3393,
    breakAfter: false,
  },
  {
    id: 'rajvi',
    name: 'Rajvi Kirit Shah',
    alt: 'Portrait of Rajvi Kirit Shah in a pink sari',
    image: PORTRAIT_IMAGES.rajvi,
    width: 1010,
    height: 1109,
    ratio: 0.9107,
    breakAfter: false,
  },
];

function calculateTimeLeft() {
  const ms = EVENT_START - Date.now();
  if (ms <= 0) return null;
  return {
    days: Math.floor(ms / 864e5),
    hours: Math.floor((ms / 36e5) % 24),
    minutes: Math.floor((ms / 6e4) % 60),
    seconds: Math.floor((ms / 1e3) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function LiveStream() {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft());
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      if (!remaining) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className={styles.page}>
      {/* Masthead */}
      <header className={styles.masthead}>
        <a className={styles.mastheadMark} href="#top">
          Rambhaben Premchand Shah
        </a>
        <nav className={styles.mastheadNav} aria-label="Sections">
          <a href="#countdown" className={styles.hideSm}>
            The day
          </a>
          <a href="#livestream">Livestream</a>
          <a href="#memory" className={styles.hideSm}>
            In memory
          </a>
        </nav>
      </header>

      <main id="top">
        {/* A. Hero */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>
              Our grandmother is celebrating her hundredth birthday
            </p>
            <h1 id="hero-title" className={styles.heroName}>
              Rambhaben
              <span>Premchand Shah</span>
            </h1>
          </div>

          <figure className={styles.heroPortrait}>
            {!imgErrors.rambhaben ? (
              <img
                src={PORTRAIT_IMAGES.rambhaben}
                width={1122}
                height={1402}
                alt="Portrait of Rambhaben Premchand Shah in a blue and violet sari"
                fetchPriority="high"
                onError={() => handleImageError('rambhaben')}
              />
            ) : (
              <div className={styles.portraitFallback}>Rambhaben Premchand Shah</div>
            )}
          </figure>

          <div className={styles.heroDetails}>
            <p className={styles.heroCentury}>
              <span className={styles.heroNumeral}>100</span>
              <span className={styles.heroYears}>years</span>
            </p>
            <p className={styles.heroMotto}>
              A century of love, strength and inspiration.
            </p>

            <dl className={styles.facts}>
              <div>
                <dt>Date</dt>
                <dd>
                  Sunday, 20 December 2026
                  <br />
                  10:00 EAT onwards
                </dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>
                  The Encore Hotel
                  <br />
                  Nakuru, Kenya
                </dd>
              </div>
            </dl>

            <p className={styles.heroRemembrance}>
              And remembering Kanti Premchand Shah on his 30th death anniversary.
            </p>
          </div>
        </section>

        {/* B. Countdown */}
        <section id="countdown" className={styles.countdown} aria-labelledby="countdown-title">
          <div className={styles.countdownIntro}>
            <h2 id="countdown-title" className={styles.label}>
              Until we gather
            </h2>
            <p className={styles.countdownWhen}>
              Sunday 20 December 2026, 10:00 East Africa Time
            </p>
          </div>

          {timeLeft ? (
            <div
              className={styles.countdownTimer}
              role="timer"
              aria-live="off"
              aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours and ${timeLeft.minutes} minutes until the celebration`}
            >
              <div className={styles.unit}>
                <span className={styles.unitValue}>{pad(timeLeft.days)}</span>
                <span className={styles.unitLabel}>Days</span>
              </div>
              <div className={styles.unit}>
                <span className={styles.unitValue}>{pad(timeLeft.hours)}</span>
                <span className={styles.unitLabel}>Hours</span>
              </div>
              <div className={styles.unit}>
                <span className={styles.unitValue}>{pad(timeLeft.minutes)}</span>
                <span className={styles.unitLabel}>Minutes</span>
              </div>
              <div className={styles.unit}>
                <span className={styles.unitValue}>{pad(timeLeft.seconds)}</span>
                <span className={styles.unitLabel}>Seconds</span>
              </div>
            </div>
          ) : (
            <p className={styles.countdownDone}>
              The celebration has begun. <a href="#livestream">Join the livestream</a>
            </p>
          )}
        </section>

        {/* C. Livestream */}
        <section id="livestream" className={styles.stream} aria-labelledby="stream-title">
          <div className={styles.streamInner}>
            <div className={styles.streamText}>
              <p className={`${styles.label} ${styles.labelLight}`}>Livestream</p>
              <h2 id="stream-title" className={styles.streamTitle}>
                Celebrate with&nbsp;us.
              </h2>
              <p className={styles.streamBody}>
                The celebration will be broadcast live from The Encore Hotel, Nakuru,
                on Sunday 20 December 2026 from 10:00 EAT. Wherever you are, you are with us.
              </p>
            </div>

            <div className={styles.streamStage}>
              <div className={styles.streamFrame}>
                {STREAM_EMBED_URL ? (
                  <iframe
                    src={STREAM_EMBED_URL}
                    title="Live stream of Rambhaben Premchand Shah's 100th birthday celebration"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <div className={styles.streamStandby}>
                    <p className={styles.streamStatus}>
                      <span className={styles.dot} aria-hidden="true" />
                      Standby
                    </p>
                    <p className={styles.streamStandbyTitle}>
                      The live stream will appear here, please wait.
                    </p>
                  </div>
                )}
              </div>
              <p className={styles.streamHelp}>
                Having technical difficulties? Message{' '}
                <a
                  href="https://wa.me/254748660944"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vansh Patel, 0748 660 944
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* D. In loving memory */}
        <section id="memory" className={styles.memory} aria-labelledby="memory-title">
          <header className={styles.memoryHeader}>
            <h2 id="memory-title" className={styles.memoryTitle}>
              In loving memory
            </h2>
          </header>

          <div className={styles.memoryGrid}>
            {MEMORY_PORTRAITS.map((person) => (
              <React.Fragment key={person.id}>
                <figure
                  className={styles.portrait}
                  style={{ '--ratio': person.ratio }}
                >
                  {!imgErrors[person.id] ? (
                    <img
                      src={person.image}
                      width={person.width}
                      height={person.height}
                      loading="lazy"
                      alt={person.alt}
                      onError={() => handleImageError(person.id)}
                    />
                  ) : (
                    <div className={styles.memoryFallback}>{person.name}</div>
                  )}
                  <figcaption>{person.name}</figcaption>
                </figure>
                {person.breakAfter && (
                  <span className={styles.memoryBreak} aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>
      </main>

      {/* E. Footer */}
      <footer className={styles.footer}>
        <p className={styles.footerLine}>With love, from the family.</p>
        <p className={styles.footerHosts}>
          Hosted by Chandni, Kirit, Ashok, Anand &amp; Akash
        </p>
      </footer>
    </div>
  );
}