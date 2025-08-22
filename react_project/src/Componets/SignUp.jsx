import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import styles from "./SignUp.module.css";

const SignUp = ({ onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();

    if (localStorage.getItem(email)) {
      alert("User already exists. Please login.");
      onClose();
    } else {
      localStorage.setItem(email, JSON.stringify({ name, password }));
      alert("Signup successful! Please login.");
      onClose();
    }
  };

  return (
    <div className={styles["login-container"]}>
      <form className={styles.login} onSubmit={handleSignUp}>
        <div className={styles["close-icon"]}>
          <FaTimes className={styles.crossicon} onClick={onClose} />
        </div>
        <div className={styles["mb-3"]}>
          <label className={styles["form-label"]}>Name</label>
          <input
            type="text"
            className={styles["form-control"]}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUp;
