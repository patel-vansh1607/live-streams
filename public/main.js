/* ------------------------------------------------------------------
   Event settings
   ------------------------------------------------------------------ */

// Same start time as the original site: Sunday 20 December 2026, 10:00 EAT (UTC+3).
const EVENT_START = new Date("2026-12-20T10:00:00+03:00").getTime();

// Paste the livestream embed URL here on the day (e.g. a YouTube
// "https://www.youtube.com/embed/VIDEO_ID" link). While it is empty,
// the standby screen is shown, exactly as on the original site.
const STREAM_EMBED_URL = "";

/* ------------------------------------------------------------------
   Countdown
   ------------------------------------------------------------------ */

function timeLeft() {
  const ms = EVENT_START - Date.now();
  if (ms <= 0) return null;
  return {
    days: Math.floor(ms / 864e5),
    hours: Math.floor((ms / 36e5) % 24),
    minutes: Math.floor((ms / 6e4) % 60),
    seconds: Math.floor((ms / 1e3) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

function initCountdown() {
  const timer = document.querySelector("[data-countdown]");
  const done = document.querySelector("[data-countdown-done]");
  if (!timer) return;

  const fields = {
    days: timer.querySelector("[data-days]"),
    hours: timer.querySelector("[data-hours]"),
    minutes: timer.querySelector("[data-minutes]"),
    seconds: timer.querySelector("[data-seconds]"),
  };

  let interval;

  function tick() {
    const t = timeLeft();
    if (!t) {
      timer.hidden = true;
      done.hidden = false;
      clearInterval(interval);
      return;
    }
    for (const key in fields) fields[key].textContent = pad(t[key]);
    timer.setAttribute(
      "aria-label",
      `${t.days} days, ${t.hours} hours and ${t.minutes} minutes until the celebration`
    );
  }

  tick();
  interval = setInterval(tick, 1000);
}

/* ------------------------------------------------------------------
   Livestream
   ------------------------------------------------------------------ */

function initStream() {
  const frame = document.querySelector("[data-stream-frame]");
  const standby = document.querySelector("[data-stream-standby]");
  if (!frame || !STREAM_EMBED_URL) return;

  const iframe = document.createElement("iframe");
  iframe.src = STREAM_EMBED_URL;
  iframe.title = "Live stream of Rambhaben Premchand Shah's 100th birthday celebration";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  frame.appendChild(iframe);
  standby.hidden = true;
}

initCountdown();
initStream();
