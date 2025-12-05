FROM apache/spark:3.4.0

USER root

# Install Python dependencies
RUN apt-get update && apt-get install -y python3-pip && \
    pip3 install --upgrade pip

WORKDIR /app

# Copy requirements
COPY requirements.txt .
RUN pip3 install -r requirements.txt

# Copy application
COPY . .

EXPOSE 5000

CMD ["python3", "app.py"]
