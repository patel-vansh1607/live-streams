import { useEffect, useState } from "react";
import styles from "./Main.module.css";

import rambhabenImg from "../../images/rambhaben-premchand-shah.webp";
import premchandImg from "../../images/premchand-depar-shah.jpg";
import kantilalImg from "../../images/kantilal-premchand-shah.webp";
import jyoshnaImg from "../../images/jyoshna-chandrakant-shah.webp";
import rajviImg from "../../images/rajvi-kirit-shah.jpg";

const PAGE_TITLE = "Rambhaben Premchand Shah · 100";
const TARGET_DATE = new Date("2026-12-20T10:00:00+03:00").getTime();

function getTimeRemaining() {
  const diff = TARGET_DATE - Date.now();
  if (diff <= 0) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00", finished: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
  const hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return { days, hours, minutes, seconds, finished: false };
}

export default function Main() {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining);

  useEffect(() => {
    document.title = PAGE_TITLE;
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <header className={styles.masthead}>
        <a className={styles.masthead__mark} href="#top">Rambhaben Premchand Shah</a>
        <nav className={styles.masthead__nav} aria-label="Sections">
          <a href="#countdown" className={styles["hide-sm"]}>The day</a>
          <a href="#livestream">Livestream</a>
          <a href="#memory" className={styles["hide-sm"]}>In memory</a>
        </nav>
      </header>

      <main id="top">
        {/* A. Hero */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.hero__text}>
            <p className={styles.eyebrow}>Our grandmother is celebrating her hundredth birthday</p>
            <h1 id="hero-title" className={styles.hero__name}>
              Rambhaben
              <span>Premchand Shah</span>
            </h1>
          </div>

          <figure className={styles.hero__portrait}>
            <img
              src={rambhabenImg}
              width="1122"
              height="1402"
              alt="Portrait of Rambhaben Premchand Shah in a blue and violet sari"
              fetchPriority="high"
            />
          </figure>

          <div className={styles.hero__details}>
            <p className={styles.hero__century}>
              <span className={styles.hero__numeral}>100</span>
              <span className={styles.hero__years}>years</span>
            </p>
            <p className={styles.hero__motto}>A century of love, strength and inspiration.</p>

            <dl className={styles.facts}>
              <div>
                <dt>Date</dt>
                <dd>Sunday, 20 December 2026<br />10:00 EAT onwards</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>The Encore Hotel<br />Nakuru, Kenya</dd>
              </div>
            </dl>

            <p className={styles.hero__remembrance}>
              And remembering Kanti Premchand Shah on his 30th death anniversary.
            </p>
          </div>
        </section>

        {/* B. Countdown */}
        <section id="countdown" className={styles.countdown} aria-labelledby="countdown-title">
          <div className={styles.countdown__intro}>
            <h2 id="countdown-title" className={styles.label}>Until we gather</h2>
            <p className={styles.countdown__when}>Sunday 20 December 2026, 10:00 East Africa Time</p>
          </div>

          <div
            className={styles.countdown__timer}
            role="timer"
            aria-live="off"
            data-countdown
            hidden={timeLeft.finished}
          >
            <div className={styles.unit}>
              <span className={styles.unit__value} data-days>{timeLeft.days}</span>
              <span className={styles.unit__label}>Days</span>
            </div>
            <div className={styles.unit}>
              <span className={styles.unit__value} data-hours>{timeLeft.hours}</span>
              <span className={styles.unit__label}>Hours</span>
            </div>
            <div className={styles.unit}>
              <span className={styles.unit__value} data-minutes>{timeLeft.minutes}</span>
              <span className={styles.unit__label}>Minutes</span>
            </div>
            <div className={styles.unit}>
              <span className={styles.unit__value} data-seconds>{timeLeft.seconds}</span>
              <span className={styles.unit__label}>Seconds</span>
            </div>
          </div>

          <p className={styles.countdown__done} data-countdown-done hidden={!timeLeft.finished}>
            The celebration has begun. <a href="#livestream">Join the livestream</a>
          </p>
        </section>

        {/* C. Livestream */}
        <section id="livestream" className={styles.stream} aria-labelledby="stream-title">
          <div className={styles.stream__inner}>
            <div className={styles.stream__text}>
              <p className={`${styles.label} ${styles["label--light"]}`}>Livestream</p>
              <h2 id="stream-title" className={styles.stream__title}>Celebrate with&nbsp;us.</h2>
              <p className={styles.stream__body}>
                The celebration will be broadcast live from The Encore Hotel, Nakuru,
                on Sunday 20 December 2026 from 10:00 EAT. Wherever you are, you are with us.
              </p>
            </div>

            <div className={styles.stream__stage}>
              <div className={styles.stream__frame} data-stream-frame>
                <div className={styles.stream__standby} data-stream-standby>
                  <p className={styles.stream__status}>
                    <span className={styles.dot} aria-hidden="true"></span>Standby
                  </p>
                  <p className={styles["stream__standby-title"]}>
                    The live stream will appear here, please wait.
                  </p>
                </div>
              </div>
              <p className={styles.stream__help}>
                Having technical difficulties? Message{" "}
                <a href="https://wa.me/254748660944" target="_blank" rel="noopener noreferrer">
                  Vansh Patel, 0748 660 944
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* D. In loving memory */}
        <section id="memory" className={styles.memory} aria-labelledby="memory-title">
          <header className={styles.memory__header}>
            <h2 id="memory-title" className={styles.memory__title}>In loving memory</h2>
          </header>

          <div className={styles.memory__grid}>
            <figure className={styles.portrait} style={{ "--ratio": 0.7621 }}>
              <img
                src={premchandImg}
                width="1067"
                height="1400"
                loading="lazy"
                alt="Painted portrait of Premchand Depar Shah"
              />
              <figcaption>Premchand Depar Shah</figcaption>
            </figure>

            <figure className={styles.portrait} style={{ "--ratio": 0.7467 }}>
              <img
                src={kantilalImg}
                width="896"
                height="1200"
                loading="lazy"
                alt="Portrait of Kantilal Premchand Shah"
              />
              <figcaption>Kantilal Premchand Shah</figcaption>
            </figure>

            <span className={styles.memory__break} aria-hidden="true"></span>

            <figure className={styles.portrait} style={{ "--ratio": 1.3393 }}>
              <img
                src={jyoshnaImg}
                width="1200"
                height="896"
                loading="lazy"
                alt="Portrait of Jyoshna Chandrakant Shah"
              />
              <figcaption>Jyoshna Chandrakant Shah</figcaption>
            </figure>

            <figure className={styles.portrait} style={{ "--ratio": 0.9107 }}>
              <img
                src={rajviImg}
                width="1010"
                height="1109"
                loading="lazy"
                alt="Portrait of Rajvi Kirit Shah in a pink sari"
              />
              <figcaption>Rajvi Kirit Shah</figcaption>
            </figure>
          </div>
        </section>
      </main>

      {/* E. Footer */}
      <footer className={styles.footer}>
        <p className={styles.footer__line}>With love, from the family.</p>
        <p className={styles.footer__hosts}>Hosted by Chandni, Kirit, Ashok, Anand &amp; Akash</p>
      </footer>
    </>
  );
}