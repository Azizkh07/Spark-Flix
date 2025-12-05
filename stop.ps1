# SparkFlix Stop Script
Write-Host "🛑 Stopping SparkFlix services..." -ForegroundColor Yellow

docker-compose down

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ All services stopped successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Error stopping services" -ForegroundColor Red
}
