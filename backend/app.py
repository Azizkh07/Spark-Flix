from flask import Flask, jsonify, request
from flask_cors import CORS
from pyspark.sql import SparkSession
from pyspark.sql.functions import *
from pyspark.sql.window import Window
import os

app = Flask(__name__)
CORS(app)

# Initialize Spark Session
def get_spark_session():
    spark = SparkSession.builder \
        .appName("NetflixStyleMovieAnalysis") \
        .master(os.getenv('SPARK_MASTER', 'local[*]')) \
        .config("spark.driver.memory", "2g") \
        .config("spark.executor.memory", "2g") \
        .getOrCreate()
    return spark

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "Backend is running!"})

@app.route('/api/movies/all', methods=['GET'])
def get_all_movies():
    """Get all movies with pagination"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Convert to pandas for easy JSON serialization
        movies = df.limit(100).toPandas().to_dict('records')
        
        return jsonify({
            "success": True,
            "total": df.count(),
            "movies": movies
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/movies/top-rated', methods=['GET'])
def get_top_rated_movies():
    """Spark Transformation: Get top rated movies"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Filter and sort by rating
        top_movies = df.filter(col("rating") >= 7.5) \
                       .orderBy(col("rating").desc()) \
                       .limit(20) \
                       .toPandas() \
                       .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Filter & Sort",
            "description": "Filtered movies with rating >= 7.5 and sorted by rating descending",
            "movies": top_movies
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/movies/by-genre/<genre>', methods=['GET'])
def get_movies_by_genre(genre):
    """Spark Transformation: Filter by genre"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Filter by genre (case insensitive)
        filtered = df.filter(lower(col("genre")).contains(genre.lower())) \
                    .orderBy(col("rating").desc()) \
                    .limit(50) \
                    .toPandas() \
                    .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Filter by Genre",
            "description": f"Filtered movies containing genre: {genre}",
            "count": len(filtered),
            "movies": filtered
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/genres', methods=['GET'])
def get_genre_analytics():
    """Spark Aggregation: Count movies by genre"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Split genres and count
        genre_stats = df.groupBy("genre") \
                       .agg(
                           count("*").alias("count"),
                           avg("rating").alias("avg_rating"),
                           avg("year").alias("avg_year")
                       ) \
                       .orderBy(col("count").desc()) \
                       .limit(15) \
                       .toPandas() \
                       .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Group By & Aggregation",
            "description": "Grouped movies by genre with count and average rating",
            "data": genre_stats
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/year-trends', methods=['GET'])
def get_year_trends():
    """Spark Aggregation: Movie trends by year"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Aggregate by year
        year_trends = df.groupBy("year") \
                       .agg(
                           count("*").alias("movie_count"),
                           avg("rating").alias("avg_rating"),
                           max("rating").alias("max_rating")
                       ) \
                       .filter(col("year") >= 1990) \
                       .orderBy("year") \
                       .toPandas() \
                       .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Time Series Aggregation",
            "description": "Movie production and rating trends by year (1990+)",
            "data": year_trends
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/director-stats', methods=['GET'])
def get_director_stats():
    """Spark Aggregation: Top directors statistics"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Top directors by movie count and average rating
        director_stats = df.groupBy("director") \
                          .agg(
                              count("*").alias("movie_count"),
                              avg("rating").alias("avg_rating"),
                              collect_list("title").alias("movies")
                          ) \
                          .filter(col("movie_count") >= 2) \
                          .orderBy(col("avg_rating").desc()) \
                          .limit(20) \
                          .toPandas()
        
        # Convert to dict and limit movies list
        director_stats['movies'] = director_stats['movies'].apply(lambda x: x[:5])
        result = director_stats.to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Group By with Collect List",
            "description": "Top directors with their movie counts and average ratings",
            "data": result
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/movies/search', methods=['GET'])
def search_movies():
    """Spark Transformation: Search movies by title"""
    try:
        query = request.args.get('q', '')
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Search in title
        results = df.filter(lower(col("title")).contains(query.lower())) \
                   .orderBy(col("rating").desc()) \
                   .limit(30) \
                   .toPandas() \
                   .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "String Matching & Filter",
            "description": f"Searched for movies containing: {query}",
            "count": len(results),
            "movies": results
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/movies/window-ranking', methods=['GET'])
def get_window_ranking():
    """Spark Window Function: Rank movies within each genre"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Window function to rank movies within each genre
        window_spec = Window.partitionBy("genre").orderBy(col("rating").desc())
        
        ranked = df.withColumn("rank", row_number().over(window_spec)) \
                  .filter(col("rank") <= 3) \
                  .orderBy("genre", "rank") \
                  .toPandas() \
                  .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Window Function - Ranking",
            "description": "Top 3 movies in each genre using window functions",
            "data": ranked
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/movies/complex-analysis', methods=['GET'])
def complex_analysis():
    """Complex Spark Analysis: Multiple transformations"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Complex transformation pipeline
        result = df.filter(col("year") >= 2000) \
                  .withColumn("decade", (floor(col("year") / 10) * 10).cast("int")) \
                  .withColumn("rating_category", 
                             when(col("rating") >= 8.0, "Excellent")
                             .when(col("rating") >= 7.0, "Good")
                             .when(col("rating") >= 6.0, "Average")
                             .otherwise("Below Average")) \
                  .groupBy("decade", "rating_category") \
                  .agg(count("*").alias("count")) \
                  .orderBy("decade", "rating_category") \
                  .toPandas() \
                  .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Complex Pipeline (Filter + Transform + Group)",
            "description": "Movies categorized by decade and rating category (2000+)",
            "data": result
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/spark-info', methods=['GET'])
def get_spark_info():
    """Get Spark cluster information"""
    try:
        spark = get_spark_session()
        return jsonify({
            "success": True,
            "spark_version": spark.version,
            "master": spark.sparkContext.master,
            "app_name": spark.sparkContext.appName
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/dataset/raw', methods=['GET'])
def get_raw_dataset():
    """Get raw dataset for viewing"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Return all rows
        data = df.toPandas().to_dict('records')
        
        return jsonify({
            "success": True,
            "total_rows": len(data),
            "columns": df.columns,
            "data": data
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/top-directors', methods=['GET'])
def get_top_directors():
    """Spark Operation: Top directors with most movies"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        directors = df.groupBy("director") \
                     .agg(
                         count("*").alias("movie_count"),
                         avg("rating").alias("avg_rating"),
                         max("rating").alias("best_rating")
                     ) \
                     .filter(col("movie_count") >= 2) \
                     .orderBy(col("movie_count").desc()) \
                     .limit(10) \
                     .toPandas() \
                     .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "GroupBy + Aggregation + Filter",
            "data": directors
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/rating-distribution', methods=['GET'])
def get_rating_distribution():
    """Spark Operation: Movies grouped by rating ranges"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        # Create rating categories
        distribution = df.withColumn("rating_range",
                                     when(col("rating") >= 9.0, "Masterpiece (9.0+)")
                                     .when(col("rating") >= 8.5, "Excellent (8.5-8.9)")
                                     .when(col("rating") >= 8.0, "Very Good (8.0-8.4)")
                                     .when(col("rating") >= 7.5, "Good (7.5-7.9)")
                                     .otherwise("Average (< 7.5)")) \
                        .groupBy("rating_range") \
                        .agg(count("*").alias("count")) \
                        .orderBy(col("count").desc()) \
                        .toPandas() \
                        .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "WithColumn + When/Otherwise + GroupBy",
            "data": distribution
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/longest-movies', methods=['GET'])
def get_longest_movies():
    """Spark Operation: Top 10 longest movies"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        longest = df.select("title", "duration", "year", "genre") \
                   .orderBy(col("duration").desc()) \
                   .limit(10) \
                   .toPandas() \
                   .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Select + OrderBy + Limit",
            "data": longest
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/decade-analysis', methods=['GET'])
def get_decade_analysis():
    """Spark Operation: Movies by decade with statistics"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        decades = df.withColumn("decade", (floor(col("year") / 10) * 10).cast("int")) \
                   .groupBy("decade") \
                   .agg(
                       count("*").alias("count"),
                       avg("rating").alias("avg_rating"),
                       avg("duration").alias("avg_duration")
                   ) \
                   .orderBy("decade") \
                   .toPandas() \
                   .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "WithColumn + Math + GroupBy + Aggregation",
            "data": decades
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/analytics/genre-year-matrix', methods=['GET'])
def get_genre_year_matrix():
    """Spark Operation: Genre distribution across recent years"""
    try:
        spark = get_spark_session()
        df = spark.read.csv('/opt/spark-data/movies.csv', header=True, inferSchema=True)
        
        matrix = df.filter(col("year") >= 2000) \
                  .groupBy("genre", "year") \
                  .agg(count("*").alias("count")) \
                  .orderBy(col("year").desc(), col("count").desc()) \
                  .limit(20) \
                  .toPandas() \
                  .to_dict('records')
        
        return jsonify({
            "success": True,
            "operation": "Filter + GroupBy Multiple Columns + OrderBy",
            "data": matrix
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
