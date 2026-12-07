import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

const FALLBACK_PATH = '/live/rambhaben-premchand-shah';

export default function NotFound() {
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
    <main className={styles.screen} aria-labelledby="not-found-heading">
      <div className={styles.frame}>
        <div className={styles.metaRow}>
          <span className={styles.code}>404</span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.path}>{pathname}</span>
        </div>

        <h1 id="not-found-heading" className={styles.heading}>
          nothing here. wrong turn, probably.
        </h1>

        <p className={styles.subtext}>
          this route doesn&apos;t exist right now. head back where you were.
        </p>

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