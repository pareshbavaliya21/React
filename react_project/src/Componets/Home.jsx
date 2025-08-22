import React, { useState, useEffect } from "react";
import Footer from "./Footer";
import Header from "./Header";
import ImageCard from "./ImageCard";
import ImageUpload from "./ImageUpload";
import styles from "./Home.module.css"; // Import the CSS module

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedInStatus = !!localStorage.getItem("loggedInUser");
    setIsLoggedIn(loggedInStatus);
  }, []);

  return (
    <>
      <Header setIsLoggedIn={setIsLoggedIn} />
      <main className={styles.container}>
        {isLoggedIn ? (
          <div className={styles.imageUploadContainer}>
            <ImageUpload />
          </div>
        ) : (
          <p className={styles.notLoggedInMessage}>
            Please log in first to upload images.
          </p>
        )}
        <ImageCard />
      </main>
      <Footer />
    </>
  );
};

export default Home;
