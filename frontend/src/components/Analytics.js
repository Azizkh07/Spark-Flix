import React, { useState, useEffect } from 'react';
import './Analytics.css';
import axios from 'axios';

function Analytics({ apiUrl }) {
  const [genreStats, setGenreStats] = useState([]);
  const [yearTrends, setYearTrends] = useState([]);
  const [topDirectors, setTopDirectors] = useState([]);
  const [ratingDist, setRatingDist] = useState([]);
  const [longestMovies, setLongestMovies] = useState([]);
  const [decadeAnalysis, setDecadeAnalysis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [genre, year, directors, rating, longest, decades] = await Promise.all([
        axios.get(`${apiUrl}/api/analytics/genres`),
        axios.get(`${apiUrl}/api/analytics/year-trends`),
        axios.get(`${apiUrl}/api/analytics/top-directors`),
        axios.get(`${apiUrl}/api/analytics/rating-distribution`),
        axios.get(`${apiUrl}/api/analytics/longest-movies`),
        axios.get(`${apiUrl}/api/analytics/decade-analysis`)
      ]);
      setGenreStats(genre.data.data || []);
      setYearTrends(year.data.data || []);
      setTopDirectors(directors.data.data || []);
      setRatingDist(rating.data.data || []);
      setLongestMovies(longest.data.data || []);
      setDecadeAnalysis(decades.data.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading Spark operations...</div>;
  }

  return (
    <div className="analytics-page">
      <h1 className="page-title">🔥 Spark Operations & Results</h1>

      {/* Operation 1: Group By Genre */}
      <div className="spark-operation">
        <div className="operation-header">
          <h2>Operation 1: GROUP BY + AGGREGATION</h2>
          <span className="operation-badge">Read → GroupBy → Aggregate</span>
        </div>
        
        <div className="code-block">
          <div className="code-title">Spark Command:</div>
          <pre><code>{`df = spark.read.csv('/opt/spark-data/movies.csv', header=True)
df.groupBy("genre") \\
  .agg(
    count("*").alias("count"),
    avg("rating").alias("avg_rating")
  ) \\
  .orderBy(col("count").desc()) \\
  .show()`}</code></pre>
        </div>

        <div className="result-table">
          <div className="code-title">Result:</div>
          <table>
            <thead>
              <tr>
                <th>Genre</th>
                <th>Count</th>
                <th>Avg Rating</th>
              </tr>
            </thead>
            <tbody>
              {genreStats.slice(0, 10).map((row, idx) => (
                <tr key={idx}>
                  <td>{row.genre}</td>
                  <td>{row.count}</td>
                  <td>{row.avg_rating?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operation 2: Filter + Group By Year */}
      <div className="spark-operation">
        <div className="operation-header">
          <h2>Operation 2: FILTER + TIME SERIES</h2>
          <span className="operation-badge">Filter → GroupBy → Aggregate</span>
        </div>
        
        <div className="code-block">
          <div className="code-title">Spark Command:</div>
          <pre><code>{`df.filter(col("year") >= 1990) \\
  .groupBy("year") \\
  .agg(
    count("*").alias("count"),
    avg("rating").alias("avg_rating")
  ) \\
  .orderBy("year") \\
  .show()`}</code></pre>
        </div>

        <div className="result-table">
          <div className="code-title">Result:</div>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Movies</th>
                <th>Avg Rating</th>
              </tr>
            </thead>
            <tbody>
              {yearTrends.slice(0, 15).map((row, idx) => (
                <tr key={idx}>
                  <td>{row.year}</td>
                  <td>{row.count}</td>
                  <td>{row.avg_rating?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operation 3: Top Directors */}
      <div className="spark-operation">
        <div className="operation-header">
          <h2>Operation 3: GROUPBY + MULTIPLE AGGREGATIONS + FILTER</h2>
          <span className="operation-badge">GroupBy → Aggregate → Filter → OrderBy</span>
        </div>
        
        <div className="code-block">
          <div className="code-title">Spark Command:</div>
          <pre><code>{`df.groupBy("director") \\
  .agg(
    count("*").alias("movie_count"),
    avg("rating").alias("avg_rating"),
    max("rating").alias("best_rating")
  ) \\
  .filter(col("movie_count") >= 2) \\
  .orderBy(col("movie_count").desc()) \\
  .show()`}</code></pre>
        </div>

        <div className="result-table">
          <div className="code-title">Result:</div>
          <table>
            <thead>
              <tr>
                <th>Director</th>
                <th>Movies</th>
                <th>Avg Rating</th>
                <th>Best Rating</th>
              </tr>
            </thead>
            <tbody>
              {topDirectors.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.director}</td>
                  <td>{row.movie_count}</td>
                  <td>{row.avg_rating?.toFixed(2)}</td>
                  <td>{row.best_rating?.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operation 4: Rating Distribution */}
      <div className="spark-operation">
        <div className="operation-header">
          <h2>Operation 4: WITH COLUMN + CONDITIONAL LOGIC</h2>
          <span className="operation-badge">WithColumn → When/Otherwise → GroupBy</span>
        </div>
        
        <div className="code-block">
          <div className="code-title">Spark Command:</div>
          <pre><code>{`df.withColumn("rating_range",
    when(col("rating") >= 9.0, "Masterpiece (9.0+)")
    .when(col("rating") >= 8.5, "Excellent (8.5-8.9)")
    .when(col("rating") >= 8.0, "Very Good (8.0-8.4)")
    .when(col("rating") >= 7.5, "Good (7.5-7.9)")
    .otherwise("Average (< 7.5)")
) \\
.groupBy("rating_range").count() \\
.orderBy(col("count").desc()) \\
.show()`}</code></pre>
        </div>

        <div className="result-table">
          <div className="code-title">Result:</div>
          <table>
            <thead>
              <tr>
                <th>Rating Range</th>
                <th>Count</th>
              </tr>
            </thead>
            <tbody>
              {ratingDist.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.rating_range}</td>
                  <td>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operation 5: Longest Movies */}
      <div className="spark-operation">
        <div className="operation-header">
          <h2>Operation 5: SELECT + ORDER BY + LIMIT</h2>
          <span className="operation-badge">Select → OrderBy → Limit</span>
        </div>
        
        <div className="code-block">
          <div className="code-title">Spark Command:</div>
          <pre><code>{`df.select("title", "duration", "year", "genre") \\
  .orderBy(col("duration").desc()) \\
  .limit(10) \\
  .show()`}</code></pre>
        </div>

        <div className="result-table">
          <div className="code-title">Result:</div>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Duration (min)</th>
                <th>Year</th>
                <th>Genre</th>
              </tr>
            </thead>
            <tbody>
              {longestMovies.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.title}</td>
                  <td>{row.duration}</td>
                  <td>{row.year}</td>
                  <td>{row.genre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operation 6: Decade Analysis */}
      <div className="spark-operation">
        <div className="operation-header">
          <h2>Operation 6: WITH COLUMN + MATH OPERATIONS</h2>
          <span className="operation-badge">WithColumn → Math → GroupBy → Aggregate</span>
        </div>
        
        <div className="code-block">
          <div className="code-title">Spark Command:</div>
          <pre><code>{`df.withColumn("decade", (floor(col("year") / 10) * 10).cast("int")) \\
  .groupBy("decade") \\
  .agg(
    count("*").alias("count"),
    avg("rating").alias("avg_rating"),
    avg("duration").alias("avg_duration")
  ) \\
  .orderBy("decade") \\
  .show()`}</code></pre>
        </div>

        <div className="result-table">
          <div className="code-title">Result:</div>
          <table>
            <thead>
              <tr>
                <th>Decade</th>
                <th>Movies</th>
                <th>Avg Rating</th>
                <th>Avg Duration</th>
              </tr>
            </thead>
            <tbody>
              {decadeAnalysis.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.decade}s</td>
                  <td>{row.count}</td>
                  <td>{row.avg_rating?.toFixed(2)}</td>
                  <td>{row.avg_duration?.toFixed(0)} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      <div className="spark-summary">
        <h2>📊 Spark Transformations Summary</h2>
        <div className="summary-grid">
          <div className="summary-card">
            <h3>Operations Used</h3>
            <ul>
              <li>✅ read.csv()</li>
              <li>✅ filter()</li>
              <li>✅ groupBy()</li>
              <li>✅ agg() - count, avg, max</li>
              <li>✅ orderBy()</li>
              <li>✅ select()</li>
              <li>✅ withColumn()</li>
              <li>✅ when/otherwise</li>
              <li>✅ limit()</li>
              <li>✅ Math operations (floor, cast)</li>
            </ul>
          </div>
          <div className="summary-card">
            <h3>Dataset Stats</h3>
            <ul>
              <li>📁 File: movies.csv</li>
              <li>📊 Total Rows: 100</li>
              <li>📋 Columns: 8</li>
              <li>🔥 Spark Version: 3.4.0</li>
              <li>🎬 Operations: 6</li>
              <li>⚡ Distributed Processing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
