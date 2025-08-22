import React from "react";
import style from "./Header.module.css";

const Header = () => {
  return (
    <>
      <div className={style.headerContainer}>
        <ul className={style.navList}>
          <li className={style.navItem}>
            <a href="#" className={style.navLink}>
              Home
            </a>
          </li>
          <li className={style.navItem}>
            <a href="#" className={style.navLink}>
              About
            </a>
          </li>
          <li className={style.navItem}>
            <a href="#" className={style.navLink}>
              Services
            </a>
          </li>
          <li className={style.navItem}>
            <a href="#" className={style.navLink}>
              Portfolio
            </a>
          </li>
          <li className={style.navItem}>
            <a href="#" className={style.navLink}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
