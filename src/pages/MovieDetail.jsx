import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./MovieDetail.css";

const API_KEY = "c45a857c193f6302f2b5061c3b85e743";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        const detailRes = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
        );
        setMovie(detailRes.data);

        const castRes = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
        );
        setCast(castRes.data.cast);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    fetchMovieDetail();
  }, [id]);

  if (!movie) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="movie-detail-page">
      <div className="movie-detail-header">
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p className="rating">⭐ {movie.vote_average} | {movie.genres.map(g => g.name).join(", ")}</p>
          <p className="release">Release Date: {movie.release_date}</p>
          <h3>Overview</h3>
          <p>{movie.overview}</p>
        </div>
        <div className="poster-container">
          <img
            src={IMG_BASE + movie.poster_path}
            alt={movie.title}
          />
        </div>
      </div>

      <h2 className="cast-title">Cast</h2>
      <div className="cast-list">
        {cast.slice(0, 10).map((actor) => (
          <div className="cast-card" key={actor.cast_id}>
            {actor.profile_path ? (
              <img src={IMG_BASE + actor.profile_path} alt={actor.name} />
            ) : (
              <div className="no-image">No Image</div>
            )}
            <p className="actor-name">{actor.name}</p>
            <p className="character-name">{actor.character}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieDetail;
