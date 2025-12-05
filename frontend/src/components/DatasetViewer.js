import React, { useState, useEffect } from 'react';
import './DatasetViewer.css';
import axios from 'axios';

function DatasetViewer({ apiUrl }) {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 20;

  useEffect(() => {
    fetchRawData();
  }, []);

  const fetchRawData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${apiUrl}/api/dataset/raw`);
      setRawData(response.data.data || []);
    } catch (error) {
      console.error('Error fetching raw dataset:', error);
    } finally {
      setLoading(false);
    }
  };

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = rawData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(rawData.length / rowsPerPage);

  if (loading) {
    return (
      <div className="dataset-loading">
        <div className="loading-spinner"></div>
        <p>Loading Dataset...</p>
      </div>
    );
  }

  return (
    <div className="dataset-container">
      <div className="dataset-header">
        <h1>Raw Dataset</h1>
        <div className="dataset-info">
          <span className="info-badge">Total Records: {rawData.length}</span>
          <span className="info-badge">Format: CSV</span>
          <span className="info-badge">Source: movies.csv</span>
        </div>
      </div>

      <div className="dataset-description">
        <h2>Dataset Information</h2>
        <p><strong>File:</strong> <code>/opt/spark-data/movies.csv</code></p>
        <p><strong>Columns:</strong> title, year, genre, director, rating, duration, description, image_url</p>
        <p><strong>Purpose:</strong> Movie dataset for Big Data analysis using Apache Spark</p>
      </div>

      <div className="table-container">
        <table className="dataset-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Director</th>
              <th>Rating</th>
              <th>Duration</th>
              <th>Description</th>
              <th>Image URL</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((row, index) => (
              <tr key={index}>
                <td>{indexOfFirstRow + index + 1}</td>
                <td className="title-cell">{row.title}</td>
                <td>{row.year}</td>
                <td><span className="genre-badge">{row.genre}</span></td>
                <td>{row.director}</td>
                <td className="rating-cell">⭐ {row.rating}</td>
                <td>{row.duration} min</td>
                <td className="desc-cell">{row.description?.substring(0, 60)}...</td>
                <td className="url-cell">
                  <a href={row.image_url} target="_blank" rel="noopener noreferrer">
                    🔗 View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button 
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          ← Previous
        </button>
        <span className="page-info">
          Page {currentPage} of {totalPages}
        </span>
        <button 
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>

      <div className="spark-operations-used">
        <h2>🔥 Spark Operations Available on This Dataset:</h2>
        <ul>
          <li><code>df.filter(col("rating") &gt;= 8.0)</code> - Filter high-rated movies</li>
          <li><code>df.groupBy("genre").count()</code> - Count movies by genre</li>
          <li><code>df.orderBy(col("year").desc())</code> - Sort by year</li>
          <li><code>df.agg(avg("rating"), max("duration"))</code> - Aggregate statistics</li>
          <li><code>Window.partitionBy("genre")</code> - Window functions for ranking</li>
        </ul>
      </div>
    </div>
  );
}

export default DatasetViewer;
