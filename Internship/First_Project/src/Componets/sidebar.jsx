import React from "react";
import style from "./sidebar.module.css";

const Sidebar = () => {
  return (
    <div className={style.sidebarContainer}>
      {/* Top Section with User Info */}
      <div className={style.topSection}>
        <img
          src="https://via.placeholder.com/100"
          alt="User Icon"
          className={style.userIcon}
        />
        <p className={style.email}>user@example.com</p>
      </div>

      {/* Menu List */}
      <ul className={style.menuList}>
        <li className={style.menuItem}>
          <a href="#" className={style.menuLink}>
            Dashboard
          </a>
        </li>
        <li className={style.menuItem}>
          <a href="#" className={style.menuLink}>
            Profile
          </a>
        </li>
        <li className={style.menuItem}>
          <a href="#" className={style.menuLink}>
            Notifications
          </a>
        </li>
        <li className={style.menuItem}>
          <a href="#" className={style.menuLink}>
            Messages
          </a>
        </li>
        <li className={style.menuItem}>
          <a href="#" className={style.menuLink}>
            Settings
          </a>
        </li>
        <li className={style.menuItem}>
          <a href="#" className={style.menuLink}>
            Logout
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
