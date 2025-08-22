import React from "react";
import styles from "./QuoteCard.module.css";

const QuoteCard = ({ quote }) => {
  return (
    <div className={styles.card}>
      <p className={styles.quote}>{`"${quote.quote}"`}</p>
      <h4 className={styles.author}>— {quote.author}</h4>
    </div>
  );
};

export default QuoteCard;
