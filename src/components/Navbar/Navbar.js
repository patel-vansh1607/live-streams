import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const BASE_PATH = '/live/rambhaben-premchand-shah';

const NAV_ITEMS = [
  { to: BASE_PATH, label: 'Home', exact: true },
  { to: `${BASE_PATH}/stream`, label: 'Live Stream', exact: false },
];

export default function Navbar({ isLive = true }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.navbarHeader}>
      <div className={styles.navbarContainer}>
        {/* Centered Navigation Links */}
        <nav className={styles.navLinks} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
              onClick={handleCloseMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Centered Live Status Pill & Mobile Toggle */}
        <div className={styles.rightActions}>
          {/* <Link
            to={`${BASE_PATH}/stream`}
            className={styles.livePill}
            onClick={handleCloseMenu}
          >
            <span className={`${styles.liveDot} ${!isLive ? styles.liveDotStandby : ''}`} />
            <span>{isLive ? 'LIVE' : 'STANDBY'}</span>
          </Link> */}

          <button
            type="button"
            className={styles.mobileMenuBtn}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </div>

      {/* Centered Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav className={styles.mobileDrawer} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
              }
              onClick={handleCloseMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}