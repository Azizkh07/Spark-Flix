import React, { useRef } from 'react';
import './MovieRow.css';
import MovieCard from './MovieCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function MovieRow({ title, movies }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const { current } = rowRef;
    if (direction === 'left') {
      current.scrollLeft -= 400;
    } else {
      current.scrollLeft += 400;
    }
  };

  return (
    <div className="movie-row">
      <div className="row-header">
        <h2>{title}</h2>
      </div>
      
      <div className="row-container">
        <div className="scroll-btn scroll-left" onClick={() => scroll('left')}>
          <FaChevronLeft />
        </div>
        
        <div className="movie-cards" ref={rowRef}>
          {movies.map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>
        
        <div className="scroll-btn scroll-right" onClick={() => scroll('right')}>
          <FaChevronRight />
        </div>
      </div>
    </div>
  );
}

export default MovieRow;
