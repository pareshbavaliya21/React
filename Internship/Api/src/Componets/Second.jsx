import { useState } from "react";
import { Link } from "react-router-dom";
const MovieTrailer = () => {
  const [movieName, setMovieName] = useState("");
  const [trailerUrl, setTrailerUrl] = useState("");

  const handleSearch = async () => {
    try {
      // Search for the movie
      const searchResponse = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=8a484ff4b486f663c3fcc415d0eb6a81&query=${movieName}`
      );
      const searchData = await searchResponse.json();
      const movieId = searchData.results[0]?.id; // Get the first movie ID

      if (!movieId) {
        alert("Movie not found!");
        return;
      }

      // Fetch movie videos
      const videoResponse = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=8a484ff4b486f663c3fcc415d0eb6a81`
      );
      const videoData = await videoResponse.json();

      // Find trailer
      const trailer = videoData.results.find(
        (video) => video.type === "Trailer" && video.site === "YouTube"
      );

      if (trailer) {
        setTrailerUrl(`https://www.youtube.com/watch?v=${trailer.key}`);
      } else {
        alert("Trailer not found!");
      }
    } catch (error) {
      console.error("Error fetching movie trailer:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Enter movie name"
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
        />
        <button onClick={handleSearch}>Search Trailer</button>
        {trailerUrl && (
          <div>
            <h3>Trailer:</h3>
            <a href={trailerUrl} target="_blank" rel="noopener noreferrer">
              Watch on YouTube
            </a>
          </div>
        )}
      </div>
      <Link to="/">Home</Link>
    </>
  );
};

export default MovieTrailer;
