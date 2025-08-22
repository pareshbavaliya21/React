import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <a href="#" className={styles.logo}>
        <svg width="24" height="24">
          <use xlinkHref="#logo-icon"></use>
        </svg>
        MyApp
      </a>
      <nav className={styles.nav}>
        <li className={styles.navItem}>
          <a href="#" className={`${styles.navLink} ${styles.active}`}>
            Home
          </a>
        </li>
        <li className={styles.navItem}>
          <a href="#" className={styles.navLink}>
            About
          </a>
        </li>
        <li className={styles.navItem}>
          <a href="#" className={styles.navLink}>
            Contact
          </a>
        </li>
      </nav>
      <div className={styles.searchBar}>
        <input type="text" placeholder="Search..." />
      </div>
      <div className={styles.authButtons}>
        <button className={`${styles.btn} ${styles.btnOutlineLight}`}>
          Login
        </button>
        <button className={`${styles.btn} ${styles.btnWarning}`}>
          Sign Up
        </button>
      </div>
    </header>
  );
};

export default Header;
