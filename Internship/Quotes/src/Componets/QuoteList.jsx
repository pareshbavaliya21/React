import React from "react";
import { useSelector } from "react-redux";
import QuoteCard from "./QuoteCard";
import styles from "./QuotesList.module.css";

const QuotesList = () => {
  const quotes = useSelector((store) => store.Quotes.quotes);
  console.log("Fetching data", quotes);
  console.log;
  return (
    <>
      <div className={styles.container}>
        <h1 className={styles.heading}>Inspirational Quote</h1>
        <div className={styles.grid}>
          {quotes && quotes.length > 0 ? (
            quotes.map((quote) => <QuoteCard key={quote.id} quote={quote} />)
          ) : (
            <p>No quotes available(Fetching...Data Not available)</p>
          )}
        </div>
      </div>
    </>
  );
};

export default QuotesList;
