# 🚀 HOW TO START YOUR PROJECT

## Tomorrow Morning - Quick Start:

### Option 1: Using the Script (Easiest)
```powershell
cd C:\Users\Takhnoussa\Desktop\projet_BIGDATA
.\start.ps1
```

### Option 2: Manual Docker Commands
```powershell
cd C:\Users\Takhnoussa\Desktop\projet_BIGDATA
docker-compose up -d
```

---

## ⏱️ Wait Time:
After running the command, wait **30-60 seconds** for all services to start.

---

## ✅ Verify Everything is Running:
```powershell
docker-compose ps
```

You should see **4 containers** with status "Up":
- `spark-master` - Up
- `spark-worker` - Up  
- `backend-api` - Up
- `frontend-ui` - Up

---

## 🌐 Open Your Application:

### Main Application:
**http://localhost:3000**

### Additional URLs (Optional):
- Backend API: http://localhost:5000/api/health
- Spark Master UI: http://localhost:8082

---

## 🛑 To Stop Everything:
```powershell
docker-compose down
```

---

## 🔧 If Something Goes Wrong:

### 1. Check if Docker Desktop is Running
- Look for Docker icon in system tray
- If not running, start Docker Desktop first

### 2. If containers fail to start:
```powershell
docker-compose down
docker-compose up -d
```

### 3. Check logs if you see errors:
```powershell
docker-compose logs backend
docker-compose logs frontend
```

### 4. Complete restart (nuclear option):
```powershell
docker-compose down
docker system prune -f
docker-compose up -d
```

---

## 📊 For Your Presentation:

### Start Order:
1. Open Docker Desktop
2. Wait for it to fully start
3. Open PowerShell
4. Run: `cd C:\Users\Takhnoussa\Desktop\projet_BIGDATA`
5. Run: `.\start.ps1`
6. Wait 60 seconds
7. Open browser to: **http://localhost:3000**

### What to Show:
1. **Dataset Tab** → Show raw data
2. **Analytics Tab** → Show Spark operations
3. **Movies Tab** → Show final results
4. **Spark UI** → http://localhost:8082

---

## 💡 Pro Tips:

- ✅ Start everything **5 minutes before** your presentation
- ✅ Keep browser tabs open to all URLs
- ✅ Have PowerShell window visible to show commands
- ✅ If presenting online, test beforehand on the same network

---

## 🎯 Quick Commands Cheat Sheet:

```powershell
# Start project
.\start.ps1

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop project
docker-compose down

# Restart if needed
docker-compose restart
```

---

**That's it! Simple as that.** 🎉

Just run `.\start.ps1` and wait 60 seconds, then open http://localhost:3000
