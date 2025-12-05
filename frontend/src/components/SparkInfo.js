import React, { useState, useEffect } from 'react';
import './SparkInfo.css';
import axios from 'axios';
import { FaDocker, FaServer, FaCog, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { SiApachespark } from 'react-icons/si';

function SparkInfo({ apiUrl }) {
  const [sparkInfo, setSparkInfo] = useState(null);
  const [backendHealth, setBackendHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSparkInfo();
  }, []);

  const fetchSparkInfo = async () => {
    try {
      setLoading(true);
      const [spark, health] = await Promise.all([
        axios.get(`${apiUrl}/api/spark-info`),
        axios.get(`${apiUrl}/api/health`)
      ]);

      setSparkInfo(spark.data);
      setBackendHealth(health.data);
    } catch (error) {
      console.error('Error fetching Spark info:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="spark-loading">
        <div className="loading-spinner"></div>
        <p>Connecting to Spark Cluster...</p>
      </div>
    );
  }

  return (
    <div className="spark-info-container">
      <div className="spark-header">
        <SiApachespark className="spark-logo" />
        <div>
          <h1>Apache Spark Cluster</h1>
          <p>Distributed Big Data Processing Engine</p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="status-grid">
        <div className="status-card success">
          <FaCheckCircle className="status-icon" />
          <div>
            <h3>Backend API</h3>
            <p>{backendHealth?.status === 'healthy' ? 'Running' : 'Offline'}</p>
          </div>
        </div>

        <div className="status-card success">
          <SiApachespark className="status-icon" />
          <div>
            <h3>Spark Cluster</h3>
            <p>Connected</p>
          </div>
        </div>

        <div className="status-card success">
          <FaDocker className="status-icon" />
          <div>
            <h3>Docker Containers</h3>
            <p>3 Active</p>
          </div>
        </div>

        <div className="status-card success">
          <FaServer className="status-icon" />
          <div>
            <h3>Workers</h3>
            <p>1 Worker Node</p>
          </div>
        </div>
      </div>

      {/* Spark Details */}
      <div className="info-section">
        <h2>
          <FaCog /> Spark Configuration
        </h2>
        <div className="config-grid">
          <div className="config-item">
            <span className="config-label">Spark Version</span>
            <span className="config-value">{sparkInfo?.spark_version || 'N/A'}</span>
          </div>
          <div className="config-item">
            <span className="config-label">Master URL</span>
            <span className="config-value">{sparkInfo?.master || 'N/A'}</span>
          </div>
          <div className="config-item">
            <span className="config-label">Application Name</span>
            <span className="config-value">{sparkInfo?.app_name || 'N/A'}</span>
          </div>
          <div className="config-item">
            <span className="config-label">Worker Memory</span>
            <span className="config-value">2 GB</span>
          </div>
          <div className="config-item">
            <span className="config-label">Worker Cores</span>
            <span className="config-value">2 Cores</span>
          </div>
          <div className="config-item">
            <span className="config-label">Driver Memory</span>
            <span className="config-value">2 GB</span>
          </div>
        </div>
      </div>

      {/* Spark Operations */}
      <div className="info-section">
        <h2>📊 Implemented Spark Operations</h2>
        <div className="operations-grid">
          <div className="operation-card">
            <div className="operation-header">
              <span className="operation-icon">🔍</span>
              <h3>Filter & Sort</h3>
            </div>
            <p>Filtering movies by rating and sorting in descending order</p>
            <code>df.filter(col("rating") {'>'}= 7.5).orderBy(col("rating").desc())</code>
          </div>

          <div className="operation-card">
            <div className="operation-header">
              <span className="operation-icon">📊</span>
              <h3>Group By & Aggregation</h3>
            </div>
            <p>Grouping movies by genre and calculating statistics</p>
            <code>df.groupBy("genre").agg(count("*"), avg("rating"))</code>
          </div>

          <div className="operation-card">
            <div className="operation-header">
              <span className="operation-icon">🪟</span>
              <h3>Window Functions</h3>
            </div>
            <p>Ranking movies within each genre partition</p>
            <code>Window.partitionBy("genre").orderBy(col("rating").desc())</code>
          </div>

          <div className="operation-card">
            <div className="operation-header">
              <span className="operation-icon">🔄</span>
              <h3>Transformations</h3>
            </div>
            <p>Complex data transformations with multiple operations</p>
            <code>df.withColumn().when().otherwise()</code>
          </div>

          <div className="operation-card">
            <div className="operation-header">
              <span className="operation-icon">🔗</span>
              <h3>Collect List</h3>
            </div>
            <p>Aggregating multiple values into lists</p>
            <code>df.groupBy().agg(collect_list("title"))</code>
          </div>

          <div className="operation-card">
            <div className="operation-header">
              <span className="operation-icon">📈</span>
              <h3>Time Series</h3>
            </div>
            <p>Analyzing trends over time periods</p>
            <code>df.groupBy("year").agg(count("*"), avg("rating"))</code>
          </div>
        </div>
      </div>

      {/* Docker Architecture */}
      <div className="info-section">
        <h2>
          <FaDocker /> Docker Architecture
        </h2>
        <div className="architecture">
          <div className="container-card">
            <div className="container-icon master">
              <SiApachespark />
            </div>
            <h3>Spark Master</h3>
            <p>Port: 8080 (Web UI)</p>
            <p>Port: 7077 (Master)</p>
            <span className="status-badge running">Running</span>
          </div>

          <div className="container-card">
            <div className="container-icon worker">
              <FaServer />
            </div>
            <h3>Spark Worker</h3>
            <p>Port: 8081 (Web UI)</p>
            <p>Memory: 2GB, Cores: 2</p>
            <span className="status-badge running">Running</span>
          </div>

          <div className="container-card">
            <div className="container-icon backend">
              <FaCog />
            </div>
            <h3>Backend API</h3>
            <p>Port: 5000 (Flask)</p>
            <p>PySpark + Flask</p>
            <span className="status-badge running">Running</span>
          </div>

          <div className="container-card">
            <div className="container-icon frontend">
              <FaCheckCircle />
            </div>
            <h3>Frontend UI</h3>
            <p>Port: 3000 (React)</p>
            <p>Netflix-style Interface</p>
            <span className="status-badge running">Running</span>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="info-section">
        <h2>🔗 Quick Access Links</h2>
        <div className="links-grid">
          <a href="http://localhost:8080" target="_blank" rel="noopener noreferrer" className="link-card">
            <SiApachespark />
            <span>Spark Master UI</span>
          </a>
          <a href="http://localhost:8081" target="_blank" rel="noopener noreferrer" className="link-card">
            <FaServer />
            <span>Spark Worker UI</span>
          </a>
          <a href="http://localhost:4040" target="_blank" rel="noopener noreferrer" className="link-card">
            <FaCog />
            <span>Spark Application UI</span>
          </a>
          <a href="http://localhost:5000/api/health" target="_blank" rel="noopener noreferrer" className="link-card">
            <FaCheckCircle />
            <span>Backend Health Check</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default SparkInfo;
