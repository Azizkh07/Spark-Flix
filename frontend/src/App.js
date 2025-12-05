import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import MovieRow from './components/MovieRow';
import Analytics from './components/Analytics';
import DatasetViewer from './components/DatasetViewer';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [activeTab, setActiveTab] = useState('movies');
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (activeTab === 'movies') {
      fetchMovies();
    }
  }, [activeTab]);

  const fetchMovies = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/movies/all`);
      setMovies(response.data.movies || []);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="App">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {activeTab === 'movies' && (
        <div className="movies-container">
          <h1 className="page-title">🎬 Movies Collection</h1>
          <MovieRow title="All Movies" movies={movies} />
        </div>
      )}

      {activeTab === 'dataset' && <DatasetViewer apiUrl={API_URL} />}
      {activeTab === 'analytics' && <Analytics apiUrl={API_URL} />}
    </div>
  );
}

export default App;
