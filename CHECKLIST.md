# Pre-Submission Checklist ✅

## Before Recording Your Video

### Installation & Setup
- [ ] Run `INSTALL.bat` or `npm run install-all`
- [ ] Verify all dependencies installed without errors
- [ ] Check that `node_modules` exists in root, backend, and frontend folders

### Testing the Application
- [ ] Run `START.bat` or `npm run dev`
- [ ] Verify backend starts on port 3001
- [ ] Verify frontend starts on port 3000
- [ ] Open http://localhost:3000 in browser
- [ ] Test all 4 developer dashboards:
  - [ ] Sarah Chen (DEV001)
  - [ ] Marcus Johnson (DEV002)
  - [ ] Priya Patel (DEV003)
  - [ ] Alex Rivera (DEV004)
- [ ] Verify metrics display correctly
- [ ] Verify insights show up
- [ ] Verify actionable steps appear
- [ ] Verify chart renders
- [ ] Test Team Summary page
- [ ] Test navigation between pages
- [ ] Test back button functionality

### API Verification
- [ ] Visit http://localhost:3001/api/health
- [ ] Should see: `{"status":"ok","message":"Developer Productivity API is running"}`
- [ ] Test http://localhost:3001/api/developers
- [ ] Should see array of 4 developers

### Code Review
- [ ] Read through `backend/services/metricsService.js`
- [ ] Understand metric calculation logic
- [ ] Review insight generation logic
- [ ] Check action prioritization logic
- [ ] Review frontend component structure
- [ ] Verify no console errors in browser (F12)

### Documentation
- [ ] Read README.md completely
- [ ] Review SETUP.md for installation steps
- [ ] Read INTERVIEW_PREP.md for talking points
- [ ] Review PROJECT_SUMMARY.md for quick reference
- [ ] Understand all design decisions

## Miro Board Preparation

### User Journey Template
- [ ] Sign up for free Miro account
- [ ] Create new board from "User Journey" template
- [ ] Map out IC user journey:
  - [ ] User goal: Understand my productivity and improve
  - [ ] Steps: Select profile → View metrics → Read insights → Take action
  - [ ] Pain points: Metrics without context, unclear next steps
  - [ ] Opportunities: Interpretation, prioritized actions
- [ ] Add screenshots from your app
- [ ] Make board publicly viewable
- [ ] Test link in incognito mode

### Miro Board Sections to Include
- [ ] User persona (IC developer)
- [ ] Current state (seeing metrics without context)
- [ ] Desired state (understanding + action)
- [ ] Journey steps with screenshots
- [ ] Pain points and solutions
- [ ] Future enhancements

## Video Recording Preparation

### Environment Setup
- [ ] Clean desktop (close unnecessary windows)
- [ ] Good lighting (face visible)
- [ ] Clear audio (test microphone)
- [ ] Quiet environment (no background noise)
- [ ] Browser zoom at 100%
- [ ] Close browser tabs except the app
- [ ] Have talking points ready (don't read from notes)

### Video Content Checklist
- [ ] Introduction (who you are, what you built) - 30s
- [ ] Problem statement (metrics without context) - 30s
- [ ] Demo of IC dashboard - 2-3 min
  - [ ] Show developer selection
  - [ ] Walk through metrics
  - [ ] Explain insights
  - [ ] Highlight actionable steps
  - [ ] Show chart visualization
- [ ] Demo of Team Summary - 30s
- [ ] Architecture explanation - 1 min
- [ ] Key design decisions - 1 min
- [ ] What you'd add next - 30s
- [ ] Closing - 15s
- [ ] **Total: 5-10 minutes**

### Video Technical Requirements
- [ ] Length: 5-10 minutes
- [ ] Format: MP4 or MOV
- [ ] Resolution: 1080p or higher
- [ ] Audio: Clear and audible
- [ ] Upload to Google Drive
- [ ] Set sharing to "Anyone with the link can view"
- [ ] Test link in incognito mode
- [ ] Verify video plays without issues

## Submission Package

### Required Deliverables
- [ ] Video walkthrough (Google Drive link)
- [ ] Miro board (public link)
- [ ] Code repository (GitHub/GitLab link) - Optional but recommended
- [ ] README.md in repository

### Optional but Recommended
- [ ] GitHub repository with:
  - [ ] All code files
  - [ ] README.md
  - [ ] SETUP.md
  - [ ] .gitignore
  - [ ] Clear commit history
- [ ] Deployed version (Vercel/Netlify for frontend, Render/Railway for backend)
- [ ] Architecture diagram image

### Final Checks
- [ ] All links work in incognito mode
- [ ] Video is clear and audible
- [ ] Miro board is complete and viewable
- [ ] Code is well-organized and commented
- [ ] README explains how to run the project
- [ ] No sensitive information in code (API keys, passwords)

## Interview Preparation

### Technical Understanding
- [ ] Can explain metric calculation logic
- [ ] Can explain insight generation
- [ ] Can explain action prioritization
- [ ] Can walk through API endpoints
- [ ] Can explain frontend component structure
- [ ] Can discuss technology choices

### Product Thinking
- [ ] Can articulate the user problem
- [ ] Can explain why this scope
- [ ] Can discuss design decisions
- [ ] Can propose next features
- [ ] Can discuss tradeoffs made

### AI Usage
- [ ] Can explain how AI was used
- [ ] Can defend all code written
- [ ] Can explain every design decision
- [ ] Can discuss what you learned

### Practice Questions
- [ ] Why these 5 metrics?
- [ ] How do you calculate lead time?
- [ ] Why JSON files instead of a database?
- [ ] What would you add next?
- [ ] How did you use AI?
- [ ] Walk me through the architecture
- [ ] How would you test this?
- [ ] What's the primary user journey?

## Day Before Submission

- [ ] Do a full test run of the application
- [ ] Practice your demo (record yourself)
- [ ] Review all documentation
- [ ] Prepare answers to common questions
- [ ] Get good sleep!

## Day of Submission

- [ ] Final test of all links
- [ ] Submit before deadline
- [ ] Confirm submission received
- [ ] Relax - you've got this! 🎉

---

## Emergency Troubleshooting

### If the app won't start:
1. Delete all `node_modules` folders
2. Run `npm run install-all` again
3. Try running backend and frontend separately
4. Check for port conflicts (3000, 3001)

### If video won't upload:
1. Compress video file (use HandBrake or similar)
2. Try different browser
3. Check Google Drive storage space
4. Upload to YouTube as unlisted if needed

### If Miro board won't save:
1. Export as PDF backup
2. Take screenshots of each section
3. Try different browser
4. Contact Miro support

### If you're stuck:
1. Review SETUP.md
2. Check README.md
3. Look at error messages carefully
4. Google the specific error
5. Don't panic - you have time!

---

**You've built something great. Now show it off! 🚀**
