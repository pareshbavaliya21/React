import React from "react";
import styles from "./BoxGrid.module.css";
const BoxGrid = ({ items }) => {
  return (
    <div className={styles.container}>
      {items.map((item, index) => (
        <div key={index} className={styles.box}>
          <img src={item.image} alt={item.name} className={styles.image} />
          <p className={styles.name}>{item.name}</p>
        </div>
      ))}
    </div>
  );
};

export default BoxGrid;
