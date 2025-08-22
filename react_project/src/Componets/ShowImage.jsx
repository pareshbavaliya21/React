import React, { useState } from "react";
import { BiSolidLike } from "react-icons/bi";
import styles from "./ShowImage.module.css";

const getRelativeTime = (timestamp) => {
  const secondsAgo = Math.floor((Date.now() - timestamp) / 1000);

  if (secondsAgo < 60) return `${secondsAgo} seconds ago`;
  const minutesAgo = Math.floor(secondsAgo / 60);
  if (minutesAgo < 60) return `${minutesAgo} minutes ago`;
  const hoursAgo = Math.floor(minutesAgo / 60);
  if (hoursAgo < 24) return `${hoursAgo} hours ago`;
  const daysAgo = Math.floor(hoursAgo / 24);
  return `${daysAgo} days ago`;
};

const ShowImage = ({ path }) => {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleClick = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const relativeTime = getRelativeTime(path.timestamp);

  return (
    <div className={styles["image-container"]}>
      <img src={path.url} alt="Uploaded" className={styles["card-image"]} />
      <div className={styles["card-footer"]}>
        <button className={styles["like-button"]} onClick={handleClick}>
          <BiSolidLike style={{ color: liked ? "red" : "black" }} />
          <small className={styles["counter"]}>{likes}</small>
        </button>
        <span className={styles.time}>{relativeTime}</span>
      </div>
    </div>
  );
};

export default ShowImage;
