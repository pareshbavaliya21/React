import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import styles from "./Login.module.css";

const Login = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem(email));

    if (storedUser && storedUser.password === password) {
      localStorage.setItem("loggedInUser", email);
      onLoginSuccess();
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className={styles["login-container"]}>
      <form className={styles.login} onSubmit={handleLogin}>
        <div className={styles["close-icon"]}>
          <FaTimes className={styles.crossicon} onClick={onClose} />
        </div>
        <div className={styles["mb-3"]}>
          <label className={styles["form-label"]}>Email address</label>
          <input
            type="email"
            className={styles["form-control"]}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className={styles["mb-3"]}>
          <label className={styles["form-label"]}>Password</label>
          <input
            type="password"
            className={styles["form-control"]}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className={styles["btn-primary"]}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
