import React from 'react';
import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img 
        src={movie.image_url} 
        alt={movie.title}
        onError={(e) => e.target.src = 'https://via.placeholder.com/300x450/333/fff?text=No+Image'}
      />
      <div className="movie-overlay">
        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating} | {movie.year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
