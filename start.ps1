# SparkFlix Startup Script
Write-Host "🚀 Starting SparkFlix - Big Data Analytics Platform" -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host ""

# Add Docker to PATH if not already there
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "Adding Docker to PATH..." -ForegroundColor Yellow
    $dockerPath = "C:\Program Files\Docker\Docker\resources\bin"
    if (Test-Path $dockerPath) {
        $env:Path += ";$dockerPath"
        Write-Host "✅ Docker added to PATH" -ForegroundColor Green
    } else {
        Write-Host "❌ Docker not found. Please install Docker Desktop first." -ForegroundColor Red
        exit 1
    }
}

# Check if Docker is running
Write-Host "Checking Docker..." -ForegroundColor Yellow
$dockerRunning = docker info 2>&1 | Select-String "Server Version"
if (-not $dockerRunning) {
    Write-Host "❌ Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Docker is running" -ForegroundColor Green
Write-Host ""

# Start services
Write-Host "🐳 Starting Docker containers..." -ForegroundColor Yellow
docker-compose up -d

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ All services started successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📊 Services are initializing - may take 1-2 minutes..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "🌐 Access the application at:" -ForegroundColor Cyan
    Write-Host "   Main App:        http://localhost:8090" -ForegroundColor White
    Write-Host "   Spark Master:    http://localhost:8082" -ForegroundColor White
    Write-Host "   Backend API:     http://localhost:5000/api/health" -ForegroundColor White
    Write-Host ""
    Write-Host "📋 View logs with: docker-compose logs -f" -ForegroundColor Yellow
    Write-Host "🛑 Stop with: docker-compose down" -ForegroundColor Yellow
    Write-Host ""
    
    # Wait and open browser
    Start-Sleep -Seconds 5
    Write-Host "🌐 Opening browser..." -ForegroundColor Cyan
    Start-Process "http://localhost:8090"
} else {
    Write-Host "❌ Failed to start services" -ForegroundColor Red
    Write-Host "Run 'docker-compose logs' to see errors" -ForegroundColor Yellow
}
