import React from "react";
import { useSelector } from "react-redux";
import styles from "./WeatherAndLocation.module.css";

const LocationDetails = () => {
  const weather = useSelector((store) => store.weather);
  console.log("this is location info", weather);
  if (!weather) {
    return <p>Loading location details...</p>;
  }
  return (
    <div className={`${styles.card} ${styles.locationCard}`}>
      <h2 className={styles.cardTitle}>Location Details</h2>
      <div className={styles.cardContent}>
        <p>
          <strong>City:</strong> {weather.location.name}
        </p>
        <p>
          <strong>Region:</strong> {weather.location.region}
        </p>
        <p>
          <strong>Country:</strong> {weather.location.country}
        </p>
        <p>
          <strong>Latitude:</strong> {weather.location.lat}
        </p>
        <p>
          <strong>Longitude:</strong> {weather.location.lon}
        </p>
        <p>
          <strong>Time Zone:</strong> {weather.location.tz_id}
        </p>
        <p>
          <strong>Local Time:</strong> {weather.location.localtime}
        </p>
      </div>
    </div>
  );
};

export default LocationDetails;
