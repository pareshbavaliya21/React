import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { WeatherSliceAction } from "../Store/WeatherSlice";

const GetWether = ({ city, setApiError }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const controller = new AbortController();

    const fetchWeatherData = async () => {
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=408c7f49bc1e4d2ca0172123240512&q=${city}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            "City not found or invalid city name.\n Please enter Valid city name"
          );
        }

        const data = await response.json();
        // console.log(data);
        dispatch(WeatherSliceAction.addInitialWeather(data));
        setApiError("");
      } catch (error) {
        if (error.name !== "AbortError") {
          setApiError(error.message || "Failed to fetch weather data.");
        }
      }
    };

    fetchWeatherData();

    return () => {
      controller.abort();
    };
  }, [city, dispatch, setApiError]);

  return null;
};

export default GetWether;
