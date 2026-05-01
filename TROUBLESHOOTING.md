# Troubleshooting Guide 🔧

## Common Issues and Solutions

### Installation Issues

#### Problem: "npm: command not found" or "node: command not found"
**Solution:**
1. Install Node.js from https://nodejs.org/ (v18 or higher)
2. Restart your terminal/command prompt
3. Verify installation: `node --version` and `npm --version`

#### Problem: "Cannot load scripts - execution policy" (PowerShell)
**Solution Option 1 (Recommended):**
- Use Command Prompt (cmd.exe) instead of PowerShell
- Run `INSTALL.bat` from Command Prompt

**Solution Option 2:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Problem: "EACCES: permission denied" during npm install
**Solution:**
- Don't use `sudo` with npm
- Check folder permissions
- Try deleting `node_modules` and `package-lock.json`, then reinstall

#### Problem: Installation hangs or takes forever
**Solution:**
1. Check your internet connection
2. Clear npm cache: `npm cache clean --force`
3. Try again: `npm install`
4. If still stuck, install manually:
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

---

### Startup Issues

#### Problem: "Port 3000 is already in use"
**Solution Option 1 - Kill the process:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use Task Manager to end the process
```

**Solution Option 2 - Change the port:**
Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3002,  // Change from 3000 to 3002
  // ...
}
```

#### Problem: "Port 3001 is already in use"
**Solution:**
Same as above, but for port 3001. Edit `backend/server.js`:
```javascript
const PORT = 3002;  // Change from 3001
```

#### Problem: Backend starts but frontend shows "Cannot connect"
**Solution:**
1. Verify backend is running: http://localhost:3001/api/health
2. Check Vite proxy config in `frontend/vite.config.js`
3. Make sure both servers are running
4. Clear browser cache and reload

#### Problem: "Cannot find module" errors
**Solution:**
1. Make sure you're in the correct directory
2. Check that `node_modules` exists
3. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

### Runtime Issues

#### Problem: Blank page in browser
**Solution:**
1. Open browser console (F12) and check for errors
2. Verify backend is running: http://localhost:3001/api/health
3. Check that frontend is running: http://localhost:3000
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try incognito/private mode

#### Problem: "Developer not found" error
**Solution:**
1. Check that `backend/data/developers.json` exists
2. Verify the developer ID in the URL matches one in the JSON file
3. Restart the backend server

#### Problem: Metrics showing as 0 or NaN
**Solution:**
1. Check that all data files exist in `backend/data/`
2. Verify data files have valid JSON
3. Check browser console for API errors
4. Restart backend server

#### Problem: Charts not rendering
**Solution:**
1. Check browser console for Recharts errors
2. Verify `recharts` is installed: `cd frontend && npm list recharts`
3. If missing: `cd frontend && npm install recharts`
4. Clear browser cache and reload

#### Problem: Styles not loading / page looks broken
**Solution:**
1. Verify Tailwind is installed: `cd frontend && npm list tailwindcss`
2. Check that `frontend/src/index.css` has Tailwind directives
3. Restart the frontend dev server
4. Clear browser cache

---

### API Issues

#### Problem: API returns 404
**Solution:**
1. Check the endpoint URL is correct
2. Verify backend is running
3. Check `backend/server.js` for the route definition
4. Look at backend console for errors

#### Problem: API returns 500 Internal Server Error
**Solution:**
1. Check backend console for error messages
2. Verify all data files exist and have valid JSON
3. Check that developer ID exists in `developers.json`
4. Restart backend server

#### Problem: CORS errors in browser console
**Solution:**
1. Verify `cors` is installed in backend: `cd backend && npm list cors`
2. Check that `app.use(cors())` is in `backend/server.js`
3. Restart backend server

---

### Data Issues

#### Problem: Want to add a new developer
**Solution:**
1. Edit `backend/data/developers.json`
2. Add a new developer object with unique ID
3. Add corresponding data in other JSON files (issues, PRs, etc.)
4. Restart backend server

#### Problem: Want to change metric values
**Solution:**
1. Edit the relevant JSON files:
   - `issues.json` - affects cycle time, bug rate
   - `pullRequests.json` - affects lead time, PR throughput
   - `deployments.json` - affects lead time, deployment frequency
   - `bugs.json` - affects bug rate
2. Restart backend server
3. Refresh browser

#### Problem: JSON file is corrupted
**Solution:**
1. Validate JSON at https://jsonlint.com/
2. Check for:
   - Missing commas
   - Extra commas
   - Unclosed brackets
   - Unescaped quotes
3. Fix and save
4. Restart backend

---

### Build Issues

#### Problem: "npm run build" fails
**Solution:**
1. Check for TypeScript errors (even though we're using JS)
2. Verify all imports are correct
3. Check for syntax errors
4. Try: `cd frontend && npm run build`

#### Problem: Build succeeds but deployed app doesn't work
**Solution:**
1. Check that API URLs are correct for production
2. Verify environment variables are set
3. Check browser console for errors
4. Ensure backend is deployed and accessible

---

### Video Recording Issues

#### Problem: Screen recording is laggy
**Solution:**
1. Close unnecessary applications
2. Use a lighter screen recorder (OBS, ShareX)
3. Record at 30fps instead of 60fps
4. Lower resolution to 1080p

#### Problem: Video file is too large to upload
**Solution:**
1. Compress with HandBrake (https://handbrake.fr/)
2. Use H.264 codec
3. Reduce bitrate to 2-5 Mbps
4. Upload to YouTube as unlisted if needed

#### Problem: Audio not recording
**Solution:**
1. Check microphone permissions
2. Test audio before full recording
3. Use system audio settings to select correct mic
4. Try different recording software

---

### Git Issues

#### Problem: Want to push to GitHub but have large files
**Solution:**
1. Make sure `.gitignore` includes `node_modules/`
2. Don't commit `node_modules` folders
3. If already committed:
   ```bash
   git rm -r --cached node_modules
   git commit -m "Remove node_modules"
   ```

#### Problem: Git push rejected
**Solution:**
1. Pull first: `git pull origin main`
2. Resolve conflicts if any
3. Push again: `git push origin main`

---

### Deployment Issues

#### Problem: Want to deploy to Vercel/Netlify
**Solution for Frontend:**
1. Build command: `npm run build`
2. Output directory: `dist`
3. Set environment variable: `VITE_API_URL=<your-backend-url>`

**Solution for Backend:**
1. Deploy to Render, Railway, or Heroku
2. Set start command: `node server.js`
3. Ensure all data files are included

#### Problem: Deployed app shows CORS errors
**Solution:**
Update `backend/server.js`:
```javascript
app.use(cors({
  origin: 'https://your-frontend-url.vercel.app'
}));
```

---

### Performance Issues

#### Problem: App is slow
**Solution:**
1. Check browser console for errors
2. Verify no infinite loops in React components
3. Check network tab for slow API calls
4. Ensure backend isn't doing unnecessary calculations

#### Problem: High memory usage
**Solution:**
1. Close unused browser tabs
2. Restart the dev servers
3. Check for memory leaks in React components
4. Use React DevTools Profiler

---

### Development Issues

#### Problem: Changes not reflecting in browser
**Solution:**
1. Check that file is saved
2. Verify dev server is running
3. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
4. Clear browser cache
5. Restart dev server

#### Problem: ESLint errors everywhere
**Solution:**
1. Install ESLint extension in your editor
2. Or disable ESLint temporarily
3. Fix errors one by one
4. Use `// eslint-disable-next-line` for exceptions

#### Problem: Want to add a new page
**Solution:**
1. Create new component in `frontend/src/pages/`
2. Add route in `frontend/src/App.jsx`
3. Add navigation link in `frontend/src/components/Navigation.jsx`

---

## Still Stuck?

### Debug Checklist
- [ ] Check browser console (F12)
- [ ] Check backend console output
- [ ] Verify all files exist
- [ ] Verify JSON files are valid
- [ ] Restart both servers
- [ ] Clear browser cache
- [ ] Try incognito mode
- [ ] Check for typos in URLs
- [ ] Verify ports are correct
- [ ] Check firewall/antivirus

### Getting Help
1. **Read the error message carefully** - It usually tells you what's wrong
2. **Google the exact error** - Someone has probably solved it
3. **Check Stack Overflow** - Search for similar issues
4. **Review the code** - Compare with working examples
5. **Start fresh** - Delete `node_modules` and reinstall

### Nuclear Option (Start Over)
If nothing works:
```bash
# Delete everything
rm -rf node_modules frontend/node_modules backend/node_modules
rm -rf package-lock.json frontend/package-lock.json backend/package-lock.json

# Reinstall
npm run install-all

# Start fresh
npm run dev
```

---

## Prevention Tips

✅ **Always save files** before testing
✅ **Check console** for errors regularly
✅ **Commit often** to Git (so you can revert)
✅ **Test after each change** (don't make 10 changes at once)
✅ **Read error messages** carefully
✅ **Keep dependencies updated** (but not during a demo!)

---

**Remember: Every developer faces these issues. Debugging is part of the job! 🐛**
