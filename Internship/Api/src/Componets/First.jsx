import { useEffect } from "react";

const First = () => {
  return useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    fetch(
      "https://api.themoviedb.org/3/movie/770906/videos?api_key=8a484ff4b486f663c3fcc415d0eb6a81",
      signal
    )
      .then((res) => res.json())
      .then(({ results }) => {
        console.log("casr: ", results);
      });
    return () => {
      controller.abort();
    };
  }, []);
};
export default First;
