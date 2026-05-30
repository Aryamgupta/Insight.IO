import React from 'react';
import { LayoutGrid, Map, MapPin, BoxSelect, Crosshair, TrendingUp, User } from 'lucide-react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>ERIC</div>
        <div className={styles.logoSub}>ROBOTICS</div>
      </div>
      
      <nav className={styles.nav}>
        <button className={`${styles.navItem} ${styles.active}`}>
          <LayoutGrid size={24} />
        </button>
        <button className={styles.navItem}>
          <Map size={24} />
        </button>
        <button className={styles.navItem}>
          <MapPin size={24} />
        </button>
        <button className={styles.navItem}>
          <BoxSelect size={24} />
        </button>
        <button className={styles.navItem}>
          <Crosshair size={24} />
        </button>
        <button className={styles.navItem}>
          <TrendingUp size={24} />
        </button>
      </nav>

      <div className={styles.bottomNav}>
        <button className={styles.navItem}>
          <User size={24} />
        </button>
      </div>
    </aside>
  );
}
