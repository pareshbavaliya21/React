import React, { useState } from "react";
import styles from "./Cancellation.module.css";

const Cancellation = () => {
  const [formData, setFormData] = useState({
    reason: "",
    feedback: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Cancellation Request Submitted:", formData);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Cancel Your Subscription</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.fieldGroup}>
          <label htmlFor="reason" className={styles.label}>
            Reason for Cancellation
          </label>
          <select
            id="reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className={styles.input}
            required
          >
            <option value="">Select a reason</option>
            <option value="cost">Too Expensive</option>
            <option value="not-using">Not Using the Service</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="feedback" className={styles.label}>
            Additional Feedback
          </label>
          <textarea
            id="feedback"
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            className={styles.input}
            rows="4"
            placeholder="Tell us how we can improve"
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <button type="submit" className={styles.submitButton}>
          Submit Cancellation
        </button>
      </form>
    </div>
  );
};

export default Cancellation;
