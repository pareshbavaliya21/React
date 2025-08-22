import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { QuoteAction } from "../Store/QuoteSlice";
import QuotesList from "./QuoteList";

const GetQuotes = () => {
  const dispatch = useDispatch();
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchWeatherData = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/quotes`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch quotes.");
        }

        const data = await response.json();
        console.log("fetch time ", data);
        dispatch(QuoteAction.addInitialQuotes(data));
        setFetching(false);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
        setFetching(false);
      }
    };

    fetchWeatherData();

    return () => {
      controller.abort();
    };
  }, [dispatch]);

  if (fetching) {
    return <p>Data Fetching Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return <QuotesList />;
};

export default GetQuotes;
