import React, { useState } from "react";
import styles from "./Refunds.module.css";

const Refunds = () => {
  const [formData, setFormData] = useState({
    reason: "",
    comments: "",
    email: "",
    transactionId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Refund Request Submitted:", formData);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Request a Refund</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.fieldGroup}>
          <label htmlFor="reason" className={styles.label}>
            Reason for Refund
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
            <option value="accidental-purchase">Accidental Purchase</option>
            <option value="technical-issues">Technical Issues</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="comments" className={styles.label}>
            Additional Comments
          </label>
          <textarea
            id="comments"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            className={styles.input}
            rows="4"
            placeholder="Provide additional details"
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

        <div className={styles.fieldGroup}>
          <label htmlFor="transactionId" className={styles.label}>
            Transaction ID
          </label>
          <input
            type="text"
            id="transactionId"
            name="transactionId"
            value={formData.transactionId}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <button type="submit" className={styles.submitButton}>
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default Refunds;
