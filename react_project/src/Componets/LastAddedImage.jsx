import React, { useEffect, useState } from "react";
import ShowImage from "./ShowImage";
import styles from "./LastImageAdded.module.css";

const LastImageAdded = () => {
  const [lastImage, setLastImage] = useState(null);

  useEffect(() => {
    const storedImages =
      JSON.parse(localStorage.getItem("imagePreviews")) || [];
    if (storedImages.length > 0) {
      setLastImage(storedImages[storedImages.length - 1]);
    }
  }, []);

  return (
    <div className={`${styles.cardcontainer} ${styles.last}`}>
      <h2>Last Image Added</h2>
      {lastImage ? (
        <ShowImage path={lastImage} />
      ) : (
        <p>No images uploaded yet.</p>
      )}
    </div>
  );
};

export default LastImageAdded;
