import React from 'react';
import './Navbar.css';
import { FaChartBar, FaFilm, FaTable } from 'react-icons/fa';
import { SiApachespark } from 'react-icons/si';

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">
          <SiApachespark className="spark-icon" />
          SPARK<span className="highlight">FLIX</span>
        </h1>
        <ul className="nav-links">
          <li 
            className={activeTab === 'movies' ? 'active' : ''}
            onClick={() => setActiveTab('movies')}
          >
            <FaFilm /> Movies
          </li>
          <li 
            className={activeTab === 'dataset' ? 'active' : ''}
            onClick={() => setActiveTab('dataset')}
          >
            <FaTable /> Dataset
          </li>
          <li 
            className={activeTab === 'analytics' ? 'active' : ''}
            onClick={() => setActiveTab('analytics')}
          >
            <FaChartBar /> Analytics
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
