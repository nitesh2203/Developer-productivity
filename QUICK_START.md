# Quick Start Guide ⚡

## 🚀 Get Running in 3 Steps

### Step 1: Install Dependencies (2-3 minutes)

**Windows - Double-click:**
```
INSTALL.bat
```

**Or use command line:**
```bash
npm run install-all
```

Wait for installation to complete. You should see:
```
✓ Root dependencies installed
✓ Backend dependencies installed
✓ Frontend dependencies installed
```

### Step 2: Start the Application (30 seconds)

**Windows - Double-click:**
```
START.bat
```

**Or use command line:**
```bash
npm run dev
```

You should see:
```
Backend running on http://localhost:3001
Frontend running on http://localhost:3000
```

### Step 3: Open in Browser

Navigate to: **http://localhost:3000**

You should see the Developer Selection page with 4 developers.

---

## ✅ Verify It's Working

### Test 1: Backend Health Check
Open: http://localhost:3001/api/health

Should see:
```json
{"status":"ok","message":"Developer Productivity API is running"}
```

### Test 2: View a Developer Dashboard
1. Click on "Sarah Chen"
2. You should see:
   - 5 metric cards
   - A bar chart
   - Insights section
   - Actionable steps

### Test 3: View Team Summary
1. Click "Team Summary" in navigation
2. You should see:
   - Team averages
   - 4 developer cards

---

## 🎯 What to Do Next

### For Demo Video
1. Read `INTERVIEW_PREP.md` for talking points
2. Practice your demo (5-10 minutes)
3. Record your video showing:
   - Problem statement
   - IC dashboard walkthrough
   - Team summary
   - Architecture explanation
   - Key decisions

### For Miro Board
1. Sign up at https://miro.com (free)
2. Use "User Journey" template
3. Map out the IC user journey
4. Add screenshots from your app
5. Make it publicly viewable

### For Understanding the Code
1. Read `README.md` for overview
2. Read `ARCHITECTURE.md` for technical details
3. Review `backend/services/metricsService.js` - this is key!
4. Understand how metrics are calculated
5. Practice explaining design decisions

---

## 📚 Documentation Guide

| File | When to Read It |
|------|----------------|
| `README.md` | First - complete overview |
| `SETUP.md` | If installation issues |
| `QUICK_START.md` | This file - fastest path |
| `ARCHITECTURE.md` | Understanding technical design |
| `INTERVIEW_PREP.md` | Before recording video |
| `PROJECT_SUMMARY.md` | Quick reference during prep |
| `CHECKLIST.md` | Before submission |
| `TROUBLESHOOTING.md` | When something breaks |

---

## 🎤 30-Second Pitch

"I built a developer productivity MVP that helps developers understand and improve their performance. Instead of just showing metrics like lead time and bug rate, it interprets what those numbers mean and suggests specific actions. For example, if your lead time is high, it explains that PRs might be waiting too long for review and suggests talking to your team about faster review cycles. The focus is on moving from data to understanding to action."

---

## 🔥 Common First-Time Issues

### Issue: "npm: command not found"
**Fix:** Install Node.js from https://nodejs.org/

### Issue: "Port already in use"
**Fix:** 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: "Cannot load scripts" (PowerShell)
**Fix:** Use Command Prompt (cmd.exe) instead

### Issue: Blank page in browser
**Fix:** 
1. Check browser console (F12)
2. Verify backend is running
3. Clear cache and reload

---

## 💡 Pro Tips

✅ **Test everything before recording** - Don't discover bugs during your demo
✅ **Practice your explanation** - Record yourself and watch it back
✅ **Understand the metrics logic** - You'll be asked about it
✅ **Have the code open** - Be ready to show specific files
✅ **Know your design decisions** - Why this scope? Why these technologies?

---

## 🎬 Demo Flow (5 minutes)

1. **Introduction** (30s)
   - "I'm [name], and I built a developer productivity MVP"
   - "The problem: metrics without context don't drive action"

2. **Show the Problem** (30s)
   - "Developers see numbers but don't know what they mean or what to do"

3. **Demo IC Dashboard** (2m)
   - Select a developer
   - Walk through metrics
   - Explain insights
   - Highlight actionable steps

4. **Show Team Summary** (30s)
   - Navigate to team view
   - Show aggregated data

5. **Explain Architecture** (1m)
   - React frontend → Express backend → JSON data
   - Metric calculation logic
   - Insight generation

6. **Key Decisions** (30s)
   - Focused scope (IC view)
   - Insights over data
   - Prioritized actions

---

## 📦 What You've Built

- ✅ Full-stack web application
- ✅ React frontend with modern UI
- ✅ Express backend with REST API
- ✅ 5 key productivity metrics
- ✅ Contextual insights
- ✅ Prioritized actionable steps
- ✅ IC dashboard + Manager view
- ✅ Sample data for 4 developers
- ✅ Complete documentation

---

## 🎯 Success Criteria

You're ready when you can:
- [ ] Start the app without errors
- [ ] Navigate through all pages
- [ ] Explain each metric calculation
- [ ] Describe the insight logic
- [ ] Justify your design decisions
- [ ] Demo the app smoothly
- [ ] Answer "why" questions

---

## 🚨 Before You Submit

- [ ] Test the app end-to-end
- [ ] Record your demo video (5-10 min)
- [ ] Create your Miro board
- [ ] Test all links in incognito mode
- [ ] Push code to GitHub (optional but recommended)
- [ ] Review `CHECKLIST.md`

---

## 🆘 Need Help?

1. Check `TROUBLESHOOTING.md` for common issues
2. Read the error message carefully
3. Google the exact error
4. Check browser console (F12)
5. Restart both servers
6. Delete `node_modules` and reinstall

---

## 🎉 You've Got This!

You've built a complete, working MVP that solves a real problem. You understand the code, the design decisions, and the user journey. Now go show it off!

**Next step:** Read `INTERVIEW_PREP.md` and practice your demo.

---

**Built with ❤️ for the Developer Productivity Intern Assignment**
