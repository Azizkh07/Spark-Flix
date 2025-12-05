# 🎬 SparkFlix - Netflix-Style Big Data Analytics Platform

![Spark](https://img.shields.io/badge/Apache%20Spark-3.5.0-orange?style=for-the-badge&logo=apache-spark)
![Docker](https://img.shields.io/badge/Docker-Compose-blue?style=for-the-badge&logo=docker)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![Flask](https://img.shields.io/badge/Flask-3.0-black?style=for-the-badge&logo=flask)

A modern, Netflix-inspired web application that showcases **Apache Spark** big data processing capabilities with a beautiful UI. This project demonstrates various Spark transformations, aggregations, and window functions on a movie dataset.

## 🌟 Features

### ✨ Modern Netflix-Style UI
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Smooth Animations**: Hover effects and transitions
- **Dark Theme**: Eye-friendly Netflix-inspired color scheme
- **Interactive Movie Cards**: Detailed information on hover

### 🔥 Spark Operations Demonstrated
- **Filter & Sort**: Advanced data filtering and ordering
- **Group By & Aggregation**: Statistical analysis by categories
- **Window Functions**: Ranking movies within partitions
- **Time Series Analysis**: Trends over decades
- **Complex Transformations**: Multi-step data pipelines
- **String Matching**: Full-text search capabilities

### 📊 Analytics Dashboard
- **Genre Distribution**: Interactive bar charts
- **Year Trends**: Time series line charts
- **Director Statistics**: Top directors with ratings
- **Window Rankings**: Top 3 movies per genre
- **Complex Pipeline Analysis**: Multi-dimensional insights

### 🐳 Docker-Based Architecture
- **Spark Master**: Cluster coordination
- **Spark Worker**: Data processing
- **Flask Backend**: API layer with PySpark
- **React Frontend**: Modern UI framework

## 🏗️ Architecture

```
┌─────────────────┐
│  React Frontend │ ──► Port 3000
│  (Netflix UI)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Flask Backend  │ ──► Port 5000
│    (PySpark)    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│      Spark Cluster          │
│  ┌───────────┐              │
│  │  Master   │ ──► 8080     │
│  └─────┬─────┘              │
│        │                    │
│  ┌─────▼─────┐              │
│  │  Worker   │ ──► 8081     │
│  └───────────┘              │
└─────────────────────────────┘
```

## 📋 Prerequisites

- **Docker Desktop** (Windows/Mac) or **Docker Engine** (Linux)
- **Docker Compose** v2.0+
- **4GB RAM** minimum (8GB recommended)
- **10GB** free disk space

## 🚀 Quick Start

### 1️⃣ Clone or Navigate to the Project

```powershell
cd c:\Users\Takhnoussa\Desktop\projet_BIGDATA
```

### 2️⃣ Start All Services

```powershell
docker-compose up -d
```

This will:
- Pull Spark 3.5.0 images
- Build backend and frontend containers
- Start all 4 services (Spark Master, Worker, Backend, Frontend)

### 3️⃣ Wait for Services to Initialize (~2 minutes)

Check status:
```powershell
docker-compose ps
```

### 4️⃣ Access the Application

- **Main Application**: http://localhost:3000
- **Spark Master UI**: http://localhost:8080
- **Spark Worker UI**: http://localhost:8081
- **Spark Application UI**: http://localhost:4040 (when running jobs)
- **Backend API**: http://localhost:5000/api/health

## 🎯 Using the Application

### Movies Tab 🎬
- Browse movies organized by categories
- View **Top Rated Movies** (filtered by rating >= 7.5)
- Explore movies by genre (Action, Drama, Sci-Fi)
- Search movies in real-time
- Hover over cards for detailed information

### Analytics Tab 📊
View interactive visualizations:
- **Genre Distribution**: Bar chart showing movie counts per genre
- **Year Trends**: Line chart of movie production over time
- **Director Statistics**: Top directors with ratings
- **Window Rankings**: Best movies per genre
- **Complex Analysis**: Multi-dimensional breakdowns

Each visualization shows:
- ✅ Spark operation used
- 📝 Code snippet
- 📊 Interactive charts

### Spark Info Tab 🔧
Monitor your Spark cluster:
- Cluster status and health
- Spark configuration details
- Implemented operations
- Docker architecture
- Quick access links to Spark UIs

## 🔬 Spark Operations Explained

### 1. Filter & Sort
```python
df.filter(col("rating") >= 7.5).orderBy(col("rating").desc())
```
Filters movies with high ratings and sorts them.

### 2. Group By & Aggregation
```python
df.groupBy("genre").agg(
    count("*").alias("count"),
    avg("rating").alias("avg_rating")
)
```
Calculates statistics by genre.

### 3. Window Functions
```python
window = Window.partitionBy("genre").orderBy(col("rating").desc())
df.withColumn("rank", row_number().over(window))
```
Ranks movies within each genre.

### 4. String Matching
```python
df.filter(lower(col("title")).contains(query.lower()))
```
Performs case-insensitive search.

### 5. Complex Transformations
```python
df.withColumn("decade", (floor(col("year") / 10) * 10))
  .withColumn("rating_category", 
     when(col("rating") >= 8.0, "Excellent")
     .otherwise("Good"))
```
Creates derived columns with conditional logic.

## 📂 Project Structure

```
projet_BIGDATA/
├── docker-compose.yml          # Multi-container orchestration
├── README.md                   # This file
│
├── backend/                    # Flask API + PySpark
│   ├── Dockerfile
│   ├── app.py                  # Main API with 10+ endpoints
│   └── requirements.txt
│
├── frontend/                   # React Application
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── index.js
│       └── components/
│           ├── Navbar.js       # Navigation with search
│           ├── Hero.js         # Featured movie banner
│           ├── MovieRow.js     # Horizontal scrolling rows
│           ├── MovieCard.js    # Individual movie cards
│           ├── Analytics.js    # Charts and visualizations
│           └── SparkInfo.js    # Cluster information
│
└── spark-data/
    └── movies.csv              # 100+ movie dataset
```

## 🛠️ API Endpoints

### Movies
- `GET /api/movies/all` - Get all movies (paginated)
- `GET /api/movies/top-rated` - Filter by rating >= 7.5
- `GET /api/movies/by-genre/<genre>` - Filter by genre
- `GET /api/movies/search?q=<query>` - Search movies
- `GET /api/movies/window-ranking` - Ranked movies per genre

### Analytics
- `GET /api/analytics/genres` - Genre distribution stats
- `GET /api/analytics/year-trends` - Time series data
- `GET /api/analytics/director-stats` - Top directors
- `GET /api/movies/complex-analysis` - Multi-dimensional analysis

### System
- `GET /api/health` - Backend health check
- `GET /api/spark-info` - Spark cluster information

## 🎨 Technologies Used

### Backend
- **Apache Spark 3.5.0**: Distributed data processing
- **PySpark**: Python API for Spark
- **Flask 3.0**: Web framework
- **Pandas**: Data manipulation
- **Flask-CORS**: Cross-origin support

### Frontend
- **React 18.2**: UI framework
- **Recharts 2.10**: Data visualization
- **React Icons**: Icon library
- **Axios**: HTTP client
- **CSS3**: Custom styling

### Infrastructure
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Bitnami Spark**: Production-ready Spark images

## 🔧 Development

### Backend Development
```powershell
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend Development
```powershell
cd frontend
npm install
npm start
```

### View Logs
```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f spark-master
```

### Restart Services
```powershell
docker-compose restart
```

### Stop Everything
```powershell
docker-compose down
```

## 📊 Dataset

The project includes a curated dataset of **100+ movies** with:
- Title, Year, Genre
- Director, Rating, Duration
- Description

You can replace `spark-data/movies.csv` with your own dataset!

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Setting up Spark in Docker (classroom-style)
- ✅ PySpark DataFrame operations
- ✅ Spark SQL functions
- ✅ Window functions and ranking
- ✅ Aggregations and grouping
- ✅ Building REST APIs with Spark
- ✅ Modern frontend development
- ✅ Docker containerization
- ✅ Microservices architecture

## 🐛 Troubleshooting

### Services won't start
```powershell
docker-compose down -v
docker-compose up --build
```

### Spark UI not accessible
Wait 1-2 minutes after starting for initialization.

### Port conflicts
Check if ports are already in use:
```powershell
netstat -ano | findstr "3000 5000 8080 8081"
```

### Out of memory
Increase Docker memory allocation:
- Docker Desktop → Settings → Resources → Memory (min 4GB)

## 📈 Future Enhancements

- [ ] Add more Spark operations (MLlib, GraphX)
- [ ] Real-time streaming with Spark Streaming
- [ ] User authentication
- [ ] Save favorite movies
- [ ] Movie recommendations using MLlib
- [ ] Export analytics reports
- [ ] Multiple datasets support

## 📝 License

This project is for educational purposes.

## 👨‍💻 Author

**Big Data Showcase Project**
- Demonstrates Spark skills
- Modern UI/UX design
- Production-ready architecture

## 🌟 Acknowledgments

- Apache Spark community
- Bitnami for Docker images
- Netflix for UI inspiration
- Movie data sources

---

## 🎉 That's It!

You now have a fully functional Big Data analytics platform with:
- ✅ Spark cluster running in Docker
- ✅ Beautiful Netflix-style UI
- ✅ 10+ Spark operations demonstrated
- ✅ Interactive visualizations
- ✅ Production-ready architecture

**Happy Sparking! 🚀**
