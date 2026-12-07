import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './ComingSoon.module.css';
import profilePhoto from '../../assets/vvp.jpeg';

const FALLBACK_PATH = '/';
const OWNER_NAME = 'Vansh Patel';
const OWNER_BRAND = 'p.vaanss';
const OWNER_ROLES =
  'Full-Stack Web Developer & UI/UX Designer · Video Editor, Photographer & Videographer';
const WHATSAPP_URL = 'https://wa.me/254748660944';
const PHONE_NUMBER = '0748660944';
const EMAIL_ADDRESS = 'pvansh830@gmail.com';

export default function ComingSoon({
  tag = 'COMING SOON',
  headline = 'something new is in the works.',
  subtext = 'this page is still being put together. check back shortly.',
  photoSrc = profilePhoto,
  photoAlt = OWNER_NAME,
}) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleGoBack = () => {
    if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
      navigate(-1);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(FALLBACK_PATH, { replace: true });
    }
  };

  return (
    <main className={styles.screen} aria-labelledby="coming-soon-heading">
      <div className={styles.frame}>
        {/* Top Meta Bar */}
        <div className={styles.metaRow}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span className={styles.tag}>{tag}</span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.path}>{pathname}</span>
        </div>

        {/* Profile & Identity Header */}
        <div className={styles.profileHeader}>
          {photoSrc && (
            <div className={styles.photoBox}>
              <img
                src={photoSrc}
                alt={photoAlt}
                className={styles.photo}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          )}

          <div className={styles.identityText}>
            <div className={styles.nameRow}>
              <span className={styles.ownerName}>{OWNER_NAME}</span>
              <span className={styles.brandTag}>{OWNER_BRAND}</span>
            </div>
            <p className={styles.rolesText}>{OWNER_ROLES}</p>
          </div>
        </div>

        {/* Main Coming Soon Message */}
        <div className={styles.messageBlock}>
          <h1 id="coming-soon-heading" className={styles.heading}>
            {headline}
          </h1>
          <p className={styles.subtext}>
            {subtext}
          </p>
        </div>

        {/* Click-to-Contact Cards */}
        <div className={styles.contactsBox} aria-label="Contact options">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactItem}
          >
            <span className={styles.contactTop}>WhatsApp · {PHONE_NUMBER}</span>
            <span className={styles.contactCta}>click to contact</span>
          </a>

          <a href={`mailto:${EMAIL_ADDRESS}`} className={styles.contactItem}>
            <span className={styles.contactTop}>Email · {EMAIL_ADDRESS}</span>
            <span className={styles.contactCta}>click to contact</span>
          </a>
        </div>

        {/* Navigation Action */}
        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleGoBack}
            className={styles.backBtn}
          >
            <span className={styles.arrow} aria-hidden="true">←</span>
            <span>go back</span>
          </button>
        </div>
      </div>
    </main>
  );
}