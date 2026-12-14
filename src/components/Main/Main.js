import { useEffect, useState } from "react";
import styles from "./Main.module.css";

import rambhabenImg from "../../images/rambhaben-premchand-shah.webp";
import premchandImg from "../../images/premchand-depar-shah.jpg";
import kantilalImg from "../../images/kantilal-premchand-shah.webp";
import jyoshnaImg from "../../images/jyoshna-chandrakant-shah.webp";
import rajviImg from "../../images/rajvi-kirit-shah.jpg";

// ==========================================
// EDITABLE PAGE TEXT & DEFAULTS
// ==========================================
const PAGE_COPY = {
  pageTitle: "Rambhaben Premchand Shah · 100",
  brandMark: "Rambhaben Premchand Shah",
  navDay: "The day",
  navLivestream: "Livestream",
  navMemory: "In memory",

  heroEyebrow: "Our grandmother is celebrating her hundredth birthday",
  heroFirstName: "Rambhaben",
  heroLastName: "Premchand Shah",
  heroYearsLabel: "years",
  heroMotto: "A century of love, strength and inspiration.",
  dateLabel: "Date",
  dateValueLine1: "Sunday, 20 December 2026",
  dateValueLine2: "10:00 EAT onwards",
  venueLabel: "Venue",
  venueValueLine1: "The Encore Hotel",
  venueValueLine2: "Nakuru, Kenya",
  heroRemembrance: "And remembering Kanti Premchand Shah on his 30th death anniversary.",

  countdownLabel: "Until we gather",
  countdownWhen: "Sunday 20 December 2026, 10:00 East Africa Time",
  countdownDonePrefix: "The celebration has begun.",
  countdownDoneLink: "Join the livestream",

  streamLabel: "Livestream",
  streamTitle: "Celebrate with us.",
  streamBody:
    "The celebration will be broadcast live from The Encore Hotel, Nakuru, on Sunday 20 December 2026 from 10:00 EAT. Wherever you are, you are with us.",
  liveBadgeText: "LIVE",
  defaultStandbyBadge: "Standby",
  defaultStandbyMessage: "The live stream will appear here, please wait.",
  defaultWaitingVideoUrl: "https://vansh.yogisportscomplex.co.ke/videos/waiting-loop.mp4",
  offlineBadgeText: "Offline",
  offlineMessage: "The broadcast is currently offline.",
  helpPrefix: "Having technical difficulties? Message Vansh Patel -",
  helpPhoneDisplay: "0748 660 944",
  helpWhatsAppUrl: "https://wa.me/254748660944",

  memoryTitle: "In loving memory",
  footerLine: "With love, from the family.",
  footerHosts: "Hosted by Chandni, Kirit, Ashok, Anand & Akash",
};

const TARGET_DATE = new Date("2026-12-20T10:00:00+03:00").getTime();
const STREAM_API_URL = "https://vansh.yogisportscomplex.co.ke/api/stream.php";

const DEFAULT_STREAM = {
  stream_mode: "standby_video",
  standby_title: PAGE_COPY.defaultStandbyMessage,
  standby_subtext: PAGE_COPY.defaultStandbyBadge,
  local_video_url: PAGE_COPY.defaultWaitingVideoUrl,
  youtube_video_id: "",
  autoplay: true,
};

const MEMORIAL_PORTRAITS = [
  {
    src: premchandImg,
    width: 1067,
    height: 1400,
    alt: "Painted portrait of Premchand Depar Shah",
    name: "Premchand Depar Shah",
  },
  {
    src: kantilalImg,
    width: 896,
    height: 1200,
    alt: "Portrait of Kantilal Premchand Shah",
    name: "Kantilal Premchand Shah",
  },
  {
    src: jyoshnaImg,
    width: 1200,
    height: 896,
    alt: "Portrait of Jyoshna Chandrakant Shah",
    name: "Jyoshna Chandrakant Shah",
  },
  {
    src: rajviImg,
    width: 1010,
    height: 1109,
    alt: "Portrait of Rajvi Kirit Shah in a pink sari",
    name: "Rajvi Kirit Shah",
  },
];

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
  const [stream, setStream] = useState(DEFAULT_STREAM);

  useEffect(() => {
    document.title = PAGE_COPY.pageTitle;
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchStreamSettings() {
      try {
        const res = await fetch(`${STREAM_API_URL}?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (active && data.ok && data.settings) {
          setStream({
            ...DEFAULT_STREAM,
            ...data.settings,
            local_video_url:
              data.settings.local_video_url || PAGE_COPY.defaultWaitingVideoUrl,
          });
        }
      } catch {
        // Keep current stream state if polling fails temporarily
      }
    }

    fetchStreamSettings();
    const poll = setInterval(fetchStreamSettings, 8000);

    return () => {
      active = false;
      clearInterval(poll);
    };
  }, []);

  const standbyBadgeLabel = stream.standby_subtext || PAGE_COPY.defaultStandbyBadge;
  const standbyMessageLabel = stream.standby_title || PAGE_COPY.defaultStandbyMessage;
  const waitingVideoSrc = stream.local_video_url || PAGE_COPY.defaultWaitingVideoUrl;

  function renderStreamStage() {
    if (stream.stream_mode === "youtube" && stream.youtube_video_id) {
      const autoplayParam = stream.autoplay ? "1" : "0";
      return (
        <div className={styles.stream__liveWrap}>
          <div className={styles.stream__liveBar}>
            <span className={styles["stream__live-badge"]}>
              <span className={styles["live-dot"]} aria-hidden="true"></span>
              {PAGE_COPY.liveBadgeText}
            </span>
          </div>
          <div className={styles.stream__playerBox}>
            <iframe
              src={`https://www.youtube.com/embed/${stream.youtube_video_id}?autoplay=${autoplayParam}&rel=0`}
              title="Rambhaben Premchand Shah 100th Birthday Livestream"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      );
    }

    if (stream.stream_mode === "standby_video" && waitingVideoSrc) {
      return (
        <div className={styles.stream__standbyMedia}>
          <video
            className={styles.stream__video}
            src={waitingVideoSrc}
            autoPlay
            loop
            muted
            playsInline
          />
          <div className={styles.stream__videoScrim} aria-hidden="true"></div>
          <div className={styles.stream__standby} data-stream-standby>
            <p className={styles.stream__status}>
              <span className={styles.dot} aria-hidden="true"></span>
              {standbyBadgeLabel}
            </p>
            <p className={styles["stream__standby-title"]}>
              {standbyMessageLabel}
            </p>
          </div>
        </div>
      );
    }

    if (stream.stream_mode === "off") {
      return (
        <div className={styles.stream__standby} data-stream-standby>
          <p className={styles.stream__status}>
            <span className={styles.dot} aria-hidden="true"></span>
            {PAGE_COPY.offlineBadgeText}
          </p>
          <p className={styles["stream__standby-title"]}>
            {PAGE_COPY.offlineMessage}
          </p>
        </div>
      );
    }

    return (
      <div className={styles.stream__standby} data-stream-standby>
        <p className={styles.stream__status}>
          <span className={styles.dot} aria-hidden="true"></span>
          {standbyBadgeLabel}
        </p>
        <p className={styles["stream__standby-title"]}>
          {standbyMessageLabel}
        </p>
      </div>
    );
  }

  return (
    <>
      <header className={styles.masthead}>
        <a className={styles.masthead__mark} href="#top">{PAGE_COPY.brandMark}</a>
        <nav className={styles.masthead__nav} aria-label="Sections">
          <a href="#countdown" className={styles["hide-sm"]}>{PAGE_COPY.navDay}</a>
          <a href="#livestream">{PAGE_COPY.navLivestream}</a>
          <a href="#memory" className={styles["hide-sm"]}>{PAGE_COPY.navMemory}</a>
        </nav>
      </header>

      <main id="top">
        {/* A. Hero */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.hero__left}>
            <div className={styles.hero__text}>
              <p className={styles.eyebrow}>{PAGE_COPY.heroEyebrow}</p>
              <h1 id="hero-title" className={styles.hero__name}>
                {PAGE_COPY.heroFirstName}
                <span>{PAGE_COPY.heroLastName}</span>
              </h1>
            </div>

            <div className={styles.hero__details}>
              <p className={styles.hero__century}>
                <span className={styles.hero__numeral}>100</span>
                <span className={styles.hero__years}>{PAGE_COPY.heroYearsLabel}</span>
              </p>
              <p className={styles.hero__motto}>{PAGE_COPY.heroMotto}</p>

              <dl className={styles.facts}>
                <div>
                  <dt>{PAGE_COPY.dateLabel}</dt>
                  <dd>{PAGE_COPY.dateValueLine1}<br />{PAGE_COPY.dateValueLine2}</dd>
                </div>
                <div>
                  <dt>{PAGE_COPY.venueLabel}</dt>
                  <dd>{PAGE_COPY.venueValueLine1}<br />{PAGE_COPY.venueValueLine2}</dd>
                </div>
              </dl>

              <p className={styles.hero__remembrance}>
                {PAGE_COPY.heroRemembrance}
              </p>
            </div>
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
        </section>

        {/* B. Countdown */}
        <section id="countdown" className={styles.countdown} aria-labelledby="countdown-title">
          <div className={styles.countdown__intro}>
            <h2 id="countdown-title" className={styles.label}>{PAGE_COPY.countdownLabel}</h2>
            <p className={styles.countdown__when}>{PAGE_COPY.countdownWhen}</p>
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
            {PAGE_COPY.countdownDonePrefix} <a href="#livestream">{PAGE_COPY.countdownDoneLink}</a>
          </p>
        </section>

        {/* C. Livestream */}
        <section id="livestream" className={styles.stream} aria-labelledby="stream-title">
          <div className={styles.stream__inner}>
            <div className={styles.stream__text}>
              <p className={`${styles.label} ${styles["label--light"]}`}>{PAGE_COPY.streamLabel}</p>
              <h2 id="stream-title" className={styles.stream__title}>{PAGE_COPY.streamTitle}</h2>
              <p className={styles.stream__body}>
                {PAGE_COPY.streamBody}
              </p>
            </div>

            <div className={styles.stream__stage}>
              <div className={styles.stream__frame} data-stream-frame>
                {renderStreamStage()}
              </div>
              <p className={styles.stream__help}>
                {PAGE_COPY.helpPrefix}{" "}
                <a href={PAGE_COPY.helpWhatsAppUrl} target="_blank" rel="noopener noreferrer">
                  {PAGE_COPY.helpPhoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* D. In loving memory */}
        <section id="memory" className={styles.memory} aria-labelledby="memory-title">
          <header className={styles.memory__header}>
            <h2 id="memory-title" className={styles.memory__title}>{PAGE_COPY.memoryTitle}</h2>
          </header>

          <div className={styles.memory__grid}>
            {MEMORIAL_PORTRAITS.map((person) => (
              <figure key={person.name} className={styles.portrait}>
                <div className={styles.portrait__media}>
                  <img
                    src={person.src}
                    width={person.width}
                    height={person.height}
                    loading="lazy"
                    alt={person.alt}
                  />
                </div>
                <figcaption>{person.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      {/* E. Footer */}
      <footer className={styles.footer}>
        <p className={styles.footer__line}>{PAGE_COPY.footerLine}</p>
        <p className={styles.footer__hosts}>{PAGE_COPY.footerHosts}</p>
      </footer>
    </>
  );
}