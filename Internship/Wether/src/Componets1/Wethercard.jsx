import React from "react";
import styles from "./WeatherAndLocation.module.css";
import { useSelector } from "react-redux";
const WeatherDetails = () => {
  const weather = useSelector((store) => store.weather);
  console.log("this is weathercard info", weather);
  if (!weather) {
    return <p>Loading weather details...</p>;
  }
  return (
    <div className={`${styles.card} ${styles.weatherCard}`}>
      <h2 className={styles.cardTitle}>Weather Details</h2>
      <div className={styles.cardContent}>
        <img
          src={weather.current.condition.icon}
          alt={weather.current.condition.text}
          className={styles.weatherIcon}
        />
        <p>
          <strong>Last Updated:</strong> {weather.current.last_updated}
        </p>
        <p>
          <strong>Condition:</strong> {weather.current.condition.text}
        </p>
        <p>
          <strong>Temperature:</strong> {weather.current.temp_c}°C /{" "}
          {weather.current.temp_f}°F
        </p>
        <p>
          <strong>Feels Like:</strong> {weather.current.feelslike_c}°C /{" "}
          {weather.current.feelslike_f}°F
        </p>
        <p>
          <strong>Daylight:</strong> {weather.current.is_day ? "Yes" : "No"}
        </p>
        <p>
          <strong>Wind:</strong> {weather.current.wind_mph} mph (
          {weather.current.wind_dir})
        </p>
        <p>
          <strong>Wind Gust:</strong> {weather.current.gust_mph} mph
        </p>
        <p>
          <strong>Pressure:</strong> {weather.current.pressure_mb} mb /{" "}
          {weather.current.pressure_in} in
        </p>
        <p>
          <strong>Precipitation:</strong> {weather.current.precip_mm} mm /{" "}
          {weather.current.precip_in} in
        </p>
        <p>
          <strong>Humidity:</strong> {weather.current.humidity}%
        </p>
        <p>
          <strong>Cloud Cover:</strong> {weather.current.cloud}%
        </p>
        <p>
          <strong>Visibility:</strong> {weather.current.vis_km} km /{" "}
          {weather.current.vis_miles} miles
        </p>
        <p>
          <strong>UV Index:</strong> {weather.current.uv}
        </p>
      </div>
    </div>
  );
};

export default WeatherDetails;
