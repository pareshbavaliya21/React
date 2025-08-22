import React, { useState } from "react";
import LastImageAdded from "./LastAddedImage";
import Login from "./Login";
import SignUp from "./SignUp";
import styles from "./Header.module.css";

const Header = ({ setIsLoggedIn }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLoggedIn, setLocalLogin] = useState(
    !!localStorage.getItem("loggedInUser")
  );
  const [showLastImage, setShowLastImage] = useState(false);

  const handleLoginClick = () => setShowLogin(true);
  const handleSignUpClick = () => setShowSignUp(true);
  const handleCloseLogin = () => setShowLogin(false);
  const handleCloseSignUp = () => setShowSignUp(false);

  const handleLoginSuccess = () => {
    setLocalLogin(true);
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLocalLogin(false);
    setIsLoggedIn(false);
  };

  const handleLastImageAdded = () => setShowLastImage(true);
  const handleHomeClick = () => setShowLastImage(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <ul className={styles.nav}>
            <li>
              <button onClick={handleHomeClick} className={styles.navLink}>
                Home
              </button>
              <button onClick={handleLastImageAdded} className={styles.navLink}>
                LastImageAdded
              </button>
            </li>
          </ul>
          <div>
            {!isLoggedIn ? (
              <>
                <button
                  type="button"
                  className={`${styles.btn} ${styles["btn-outline-light"]}`}
                  onClick={handleLoginClick}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={`${styles.btn} ${styles["btn-warning"]}`}
                  onClick={handleSignUpClick}
                >
                  SignUp
                </button>
              </>
            ) : (
              <button
                type="button"
                className={`${styles.btn} ${styles["btn-outline-light"]}`}
                onClick={handleLogout}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </header>
      {showLogin && (
        <Login onClose={handleCloseLogin} onLoginSuccess={handleLoginSuccess} />
      )}
      {showSignUp && <SignUp onClose={handleCloseSignUp} />}
      {showLastImage && <LastImageAdded />}
    </>
  );
};

export default Header;
