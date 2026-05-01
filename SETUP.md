# Setup Guide

## Quick Start (Windows)

### Step 1: Install Dependencies

Open PowerShell or Command Prompt in the project directory and run:

```bash
npm run install-all
```

This will install dependencies for:
- Root project (concurrently for running both servers)
- Backend (Express, CORS)
- Frontend (React, Vite, Tailwind, Recharts, React Router)

### Step 2: Start the Application

```bash
npm run dev
```

This starts:
- Backend API on http://localhost:3001
- Frontend app on http://localhost:3000

### Step 3: Open in Browser

Navigate to: **http://localhost:3000**

You should see the Developer Selection page with 4 developers.

## Troubleshooting

### PowerShell Execution Policy Error

If you see an error about scripts being disabled:

```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled
```

**Solution 1: Use Command Prompt instead**
- Open Command Prompt (cmd.exe) instead of PowerShell
- Run the same commands

**Solution 2: Change PowerShell execution policy (requires admin)**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Port Already in Use

If port 3000 or 3001 is already in use:

**Option 1: Kill the process**
```bash
# Find process on port 3000
netstat -ano | findstr :3000

# Kill it (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Option 2: Change the port**
- Edit `frontend/vite.config.js` to change frontend port
- Edit `backend/server.js` to change backend port

### Dependencies Not Installing

If `npm run install-all` fails:

**Install manually:**

```bash
# Root
npm install

# Backend
cd backend
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..
```

### Backend Not Starting

If you see "Cannot find module" errors:

1. Make sure you're in the project root directory
2. Check that `backend/node_modules` exists
3. Try reinstalling backend dependencies:
   ```bash
   cd backend
   rm -rf node_modules
   npm install
   cd ..
   ```

### Frontend Not Loading

If the frontend shows a blank page:

1. Check browser console for errors (F12)
2. Verify backend is running on port 3001
3. Try clearing browser cache
4. Check that `frontend/node_modules` exists

## Manual Setup (Alternative)

If the automated scripts don't work, you can run everything manually:

### Terminal 1 - Backend
```bash
cd backend
npm install
node server.js
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

## Verifying the Setup

### Check Backend
Visit: http://localhost:3001/api/health

You should see:
```json
{
  "status": "ok",
  "message": "Developer Productivity API is running"
}
```

### Check Frontend
Visit: http://localhost:3000

You should see the Developer Selection page with 4 developer cards.

### Test the Full Flow
1. Click on any developer (e.g., "Sarah Chen")
2. You should see their dashboard with:
   - 5 metric cards
   - A bar chart
   - Insights section
   - Actionable steps section
3. Click "Team Summary" in the navigation
4. You should see team averages and all developers

## Development Tips

### Hot Reload
- Frontend: Changes to React files auto-reload
- Backend: Restart the server after changes (or use `node --watch server.js` on Node 18+)

### Viewing API Responses
Use browser DevTools (F12) → Network tab to see API calls and responses

### Modifying Data
Edit JSON files in `backend/data/` to change metrics:
- `developers.json` - Add/modify developers
- `issues.json` - Change issue data
- `pullRequests.json` - Modify PR data
- `deployments.json` - Update deployment data
- `bugs.json` - Change bug data

After editing, restart the backend server.

## Next Steps

Once everything is running:
1. Explore the UI and click through different developers
2. Review the code structure in `README.md`
3. Understand the metric calculation logic in `backend/services/metricsService.js`
4. Practice explaining the design decisions for your interview

## Need Help?

If you're still having issues:
1. Check that Node.js is installed: `node --version` (should be v18+)
2. Check that npm is installed: `npm --version`
3. Make sure you're in the correct directory
4. Try deleting all `node_modules` folders and reinstalling
5. Check for any firewall or antivirus blocking ports 3000/3001
