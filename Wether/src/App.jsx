import React, { useState } from "react";
import styles from "./App.module.css";
import WeatherDetails from "./Componets1/Wethercard";
import LocationDetails from "./Componets1/Locationcard";
import GetWether from "./Componetas/GetWether";
import Footer from "./Componets1/Footer";
// import ChartsOverviewDemo from "./Componets1/Chart";

const App = () => {
  const [city, setCity] = useState("");
  const [showComponents, setShowComponents] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleCityChange = (event) => {
    setCity(event.target.value);
    setShowComponents(false);
    setApiError("");
  };

  const handleSearch = () => {
    if (city.trim() !== "") {
      setShowComponents(true);
    } else {
      alert("Please enter a city name.");
      setShowComponents(false);
    }
  };

  return (
    <div className={styles.app}>
      <div className={styles.heroSection}>
        <h1 className={styles.heroTitle}>Weather & Location Dashboard</h1>
        <p className={styles.heroSubtitle}>
          Get real-time weather updates and precise location information.
        </p>
      </div>
      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={handleCityChange}
          className={styles.searchInput}
        />
        <button onClick={handleSearch} className={styles.searchButton}>
          Search
        </button>
      </div>

      {apiError && <p className={styles.errorMessage}>{apiError}</p>}

      {showComponents && !apiError && (
        <div className={styles.cards}>
          <GetWether city={city} setApiError={setApiError} />
          <WeatherDetails />
          <LocationDetails />
          {/* <ChartsOverviewDemo /> */}
          <Footer />
        </div>
      )}
    </div>
  );
};

export default App;
