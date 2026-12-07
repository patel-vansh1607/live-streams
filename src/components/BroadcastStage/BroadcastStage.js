import React, { useEffect, useState } from 'react';
import styles from './BroadcastStage.module.css';

const WHATSAPP_SUPPORT_URL = 'https://wa.me/254748660944';

// Sunday, 20th December 2026 at 10:00 AM EAT (GMT+3)
const BROADCAST_TARGET_MS = new Date('2026-12-20T10:00:00+03:00').getTime();

function getTimeRemaining() {
  const diff = BROADCAST_TARGET_MS - Date.now();
  if (diff <= 0) {
    return { countdownFinished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    countdownFinished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padUnit(value) {
  return String(value).padStart(2, '0');
}

export default function BroadcastStage({ onLiveStatusChange }) {
  const [countdown, setCountdown] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof onLiveStatusChange === 'function') {
      onLiveStatusChange(false);
    }
  }, [onLiveStatusChange]);

  return (
    <main id="live-broadcast" className={styles.countdownSection}>
      <div className={styles.countdownCard}>
        <div className={styles.countdownHeader}>
          <span className={styles.countdownPill}>
            <span className={styles.statusDot} />
            LIVE STREAM COUNTDOWN
          </span>
          <p className={styles.countdownSchedule}>
            Sunday, 20th December 2026 • 10:00 AM EAT • The Encore Hotel, Nakuru, Kenya
          </p>
        </div>

        <div className={styles.timerGrid} role="timer" aria-live="polite">
          <div className={styles.timeBox}>
            <span className={styles.timeValue}>{padUnit(countdown.days)}</span>
            <span className={styles.timeLabel}>Days</span>
          </div>
          <span className={styles.colon} aria-hidden="true">:</span>
          <div className={styles.timeBox}>
            <span className={styles.timeValue}>{padUnit(countdown.hours)}</span>
            <span className={styles.timeLabel}>Hours</span>
          </div>
          <span className={styles.colon} aria-hidden="true">:</span>
          <div className={styles.timeBox}>
            <span className={styles.timeValue}>{padUnit(countdown.minutes)}</span>
            <span className={styles.timeLabel}>Minutes</span>
          </div>
          <span className={styles.colon} aria-hidden="true">:</span>
          <div className={styles.timeBox}>
            <span className={styles.timeValue}>{padUnit(countdown.seconds)}</span>
            <span className={styles.timeLabel}>Seconds</span>
          </div>
        </div>

        <div className={styles.streamStageWrapper}>
          <div className={styles.waitingScreen}>
            <span className={styles.waitingBadge}>STANDBY • WAITING SCREEN</span>
            <h2 className={styles.waitingTitle}>
              Live stream will appear here, please wait.
            </h2>
            <p className={styles.waitingText}>
              If you have any technical difficulties, message{' '}
              <a
                href={WHATSAPP_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappLink}
              >
                Vansh Patel - 0748660944
              </a>{' '}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}