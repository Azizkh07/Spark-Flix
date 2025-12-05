import React, { useState, useEffect } from 'react';
import './Hero.css';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';

function Hero({ movies }) {
  const [currentMovie, setCurrentMovie] = useState(null);

  useEffect(() => {
    if (movies && movies.length > 0) {
      // Pick a random top movie for hero
      const randomMovie = movies[Math.floor(Math.random() * Math.min(5, movies.length))];
      setCurrentMovie(randomMovie);
    }
  }, [movies]);

  if (!currentMovie) return null;

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  return (
    <header 
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to top, #141414, transparent 90%), 
                         linear-gradient(to right, #141414 20%, transparent 80%),
                         url('/movie-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="hero-content">
        <div className="spark-badge">
          ⚡ Spark Transformation: TOP_RATED
        </div>
        <h1 className="hero-title">{currentMovie.title}</h1>
        <div className="hero-meta">
          <span className="rating">⭐ {currentMovie.rating}</span>
          <span>{currentMovie.year}</span>
          <span>{currentMovie.genre}</span>
          <span>{currentMovie.duration} min</span>
        </div>
        <p className="hero-description">
          {truncate(currentMovie.description, 200)}
        </p>
        <p className="hero-director">
          <strong>Director:</strong> {currentMovie.director}
        </p>
        <div className="hero-buttons">
          <button className="btn btn-play">
            <FaPlay /> Play
          </button>
          <button className="btn btn-info">
            <FaInfoCircle /> More Info
          </button>
        </div>
      </div>
    </header>
  );
}

export default Hero;
