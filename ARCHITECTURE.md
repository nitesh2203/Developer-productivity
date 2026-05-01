# Architecture Documentation 🏗️

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                     http://localhost:3000                    │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │
┌────────────────────────────▼────────────────────────────────┐
│                    REACT FRONTEND (Vite)                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages:                                              │   │
│  │  • DeveloperSelector.jsx                             │   │
│  │  • DeveloperDashboard.jsx                            │   │
│  │  • TeamSummary.jsx                                   │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Components:                                         │   │
│  │  • Navigation, MetricsCard, MetricsChart             │   │
│  │  • InsightsSection, ActionsSection                   │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Styling: Tailwind CSS                               │   │
│  │  Charts: Recharts                                    │   │
│  │  Routing: React Router                               │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ Vite Proxy: /api/* → :3001
                             │
┌────────────────────────────▼────────────────────────────────┐
│                   EXPRESS BACKEND (Node.js)                  │
│                     http://localhost:3001                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Endpoints (server.js):                          │   │
│  │  • GET /api/health                                   │   │
│  │  • GET /api/developers                               │   │
│  │  • GET /api/developers/:id                           │   │
│  │  • GET /api/metrics/:developerId                     │   │
│  │  • GET /api/insights/:developerId                    │   │
│  │  • GET /api/actions/:developerId                     │   │
│  │  • GET /api/dashboard/:developerId                   │   │
│  │  • GET /api/team-summary                             │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Services:                                           │   │
│  │  • metricsService.js                                 │   │
│  │    - calculateMetrics()                              │   │
│  │    - getInsights()                                   │   │
│  │    - getActionableSteps()                            │   │
│  │  • developerService.js                               │   │
│  │    - getDevelopers()                                 │   │
│  │    - getDeveloperById()                              │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ fs.readFileSync()
                             │
┌────────────────────────────▼────────────────────────────────┐
│                        DATA LAYER (JSON)                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  developers.json    - Developer profiles             │   │
│  │  issues.json        - Jira-like issue data           │   │
│  │  pullRequests.json  - GitHub PR data                 │   │
│  │  deployments.json   - CI/CD deployment data          │   │
│  │  bugs.json          - Production bug data            │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Example: Loading Developer Dashboard

```
1. User clicks "Sarah Chen" on home page
   ↓
2. React Router navigates to /developer/DEV001
   ↓
3. DeveloperDashboard component mounts
   ↓
4. useEffect() triggers fetch('/api/dashboard/DEV001')
   ↓
5. Vite proxy forwards to http://localhost:3001/api/dashboard/DEV001
   ↓
6. Express route handler receives request
   ↓
7. getDeveloperById('DEV001') reads developers.json
   ↓
8. calculateMetrics('DEV001') reads all data files and computes:
      - Lead Time (from PRs + deployments)
      - Cycle Time (from issues)
      - Bug Rate (from bugs + issues)
      - Deployment Frequency (from deployments)
      - PR Throughput (from PRs)
   ↓
9. getInsights(metrics) generates contextual interpretations
   ↓
10. getActionableSteps(metrics) generates prioritized actions
   ↓
11. Backend returns JSON:
    {
      developer: {...},
      metrics: {...},
      insights: {...},
      actions: [...]
    }
   ↓
12. Frontend receives data and updates state
   ↓
13. React re-renders with:
      - MetricsCard components (5 metrics)
      - MetricsChart component (bar chart)
      - InsightsSection component
      - ActionsSection component
   ↓
14. User sees complete dashboard
```

## Component Hierarchy

```
App.jsx
├── Navigation.jsx
└── Routes
    ├── DeveloperSelector.jsx
    │   └── (Developer cards)
    │
    ├── DeveloperDashboard.jsx
    │   ├── MetricsCard.jsx (×5)
    │   ├── MetricsChart.jsx
    │   ├── InsightsSection.jsx
    │   └── ActionsSection.jsx
    │
    └── TeamSummary.jsx
        └── (Developer summary cards)
```

## API Request/Response Examples

### GET /api/dashboard/DEV001

**Request:**
```http
GET http://localhost:3001/api/dashboard/DEV001
```

**Response:**
```json
{
  "developer": {
    "id": "DEV001",
    "name": "Sarah Chen",
    "email": "sarah.chen@company.com",
    "team": "Platform",
    "role": "Senior Engineer",
    "joinDate": "2023-01-15"
  },
  "metrics": {
    "leadTime": 2.0,
    "cycleTime": 2.67,
    "bugRate": 0.33,
    "deploymentFrequency": 3,
    "prThroughput": 3,
    "completedIssues": 3,
    "totalBugs": 1
  },
  "insights": {
    "overall": "📊 Mixed performance...",
    "leadTimeInsight": "✅ Excellent! Your changes...",
    "cycleTimeInsight": "✅ Great velocity!...",
    "bugRateInsight": "🔴 High bug rate suggests...",
    "deploymentInsight": "🔴 Low deployment frequency...",
    "prInsight": "🔴 Low PR throughput..."
  },
  "actions": [
    {
      "priority": "high",
      "category": "Quality",
      "action": "Increase test coverage",
      "description": "High bug rate detected...",
      "icon": "🐛"
    }
  ]
}
```

## Metric Calculation Logic

### Lead Time for Changes

```javascript
// For each merged PR:
leadTime = (deploymentDate - prOpenedDate) / (1000 * 60 * 60 * 24)

// Average all lead times
avgLeadTime = sum(leadTimes) / count(leadTimes)
```

**Example:**
```
PR-1001: Opened Apr 4, Deployed Apr 6 = 2 days
PR-1002: Opened Apr 7, Deployed Apr 9 = 2 days
PR-1003: Opened Apr 11, Deployed Apr 13 = 2 days
Average: (2 + 2 + 2) / 3 = 2.0 days
```

### Cycle Time

```javascript
// For each completed issue:
cycleTime = (doneDate - startDate) / (1000 * 60 * 60 * 24)

// Average all cycle times
avgCycleTime = sum(cycleTimes) / count(cycleTimes)
```

**Example:**
```
TASK-101: Started Apr 1, Done Apr 5 = 4 days
TASK-102: Started Apr 6, Done Apr 8 = 2 days
TASK-103: Started Apr 10, Done Apr 12 = 2 days
Average: (4 + 2 + 2) / 3 = 2.67 days
```

### Bug Rate

```javascript
bugRate = totalBugs / completedIssues
```

**Example:**
```
Bugs: 1 (BUG-001)
Completed Issues: 3 (TASK-101, 102, 103)
Bug Rate: 1 / 3 = 0.33 (33%)
```

### Deployment Frequency

```javascript
deploymentFrequency = count(successful deployments)
```

**Example:**
```
DEPLOY-001, DEPLOY-002, DEPLOY-003
Frequency: 3 deployments
```

### PR Throughput

```javascript
prThroughput = count(merged PRs)
```

**Example:**
```
PR-1001, PR-1002, PR-1003
Throughput: 3 PRs
```

## Insight Generation Logic

### Threshold-Based Rules

```javascript
// Lead Time
if (leadTime < 2) → "✅ Excellent!"
else if (leadTime < 5) → "⚠️ Moderate"
else → "🔴 High lead time"

// Cycle Time
if (cycleTime < 3) → "✅ Great velocity!"
else if (cycleTime < 7) → "⚠️ Moderate"
else → "🔴 Long cycle time"

// Bug Rate
if (bugRate < 0.1) → "✅ Low bug rate!"
else if (bugRate < 0.3) → "⚠️ Moderate"
else → "🔴 High bug rate"

// Deployment Frequency
if (frequency >= 10) → "✅ High frequency!"
else if (frequency >= 5) → "⚠️ Moderate"
else → "🔴 Low frequency"

// PR Throughput
if (throughput >= 10) → "✅ High throughput!"
else if (throughput >= 5) → "⚠️ Moderate"
else → "🔴 Low throughput"
```

## Action Prioritization Logic

```javascript
// High Priority Actions (Critical Issues)
if (leadTime >= 5) → "Review PR approval process"
if (cycleTime >= 7) → "Break down large tasks"
if (bugRate >= 0.3) → "Increase test coverage"

// Medium Priority Actions (Improvements)
if (leadTime >= 2) → "Optimize deployment pipeline"
if (bugRate >= 0.1) → "Review testing strategy"
if (deploymentFrequency < 5) → "Ship smaller, more often"
if (prThroughput < 5) → "Reduce PR size or unblock work"

// Low Priority (Maintenance)
if (all metrics good) → "Maintain momentum"
```

## Technology Stack Details

### Frontend Dependencies
```json
{
  "react": "^18.2.0",           // UI framework
  "react-dom": "^18.2.0",       // React DOM renderer
  "react-router-dom": "^6.22.0", // Client-side routing
  "recharts": "^2.12.0",        // Chart library
  "tailwindcss": "^3.4.1",      // CSS framework
  "vite": "^5.1.0"              // Build tool
}
```

### Backend Dependencies
```json
{
  "express": "^4.18.2",         // Web framework
  "cors": "^2.8.5"              // CORS middleware
}
```

### Development Dependencies
```json
{
  "concurrently": "^8.2.2"      // Run multiple processes
}
```

## File Structure Details

```
developer-productivity-mvp/
│
├── backend/                    # Backend server
│   ├── data/                   # JSON data files
│   │   ├── developers.json     # 4 developers
│   │   ├── issues.json         # 12 issues
│   │   ├── pullRequests.json   # 12 PRs
│   │   ├── deployments.json    # 12 deployments
│   │   └── bugs.json           # 4 bugs
│   ├── services/               # Business logic
│   │   ├── metricsService.js   # Metrics calculation
│   │   └── developerService.js # Developer data access
│   ├── server.js               # Express app
│   └── package.json            # Backend dependencies
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── DeveloperSelector.jsx
│   │   │   ├── DeveloperDashboard.jsx
│   │   │   └── TeamSummary.jsx
│   │   ├── components/         # Reusable components
│   │   │   ├── Navigation.jsx
│   │   │   ├── MetricsCard.jsx
│   │   │   ├── MetricsChart.jsx
│   │   │   ├── InsightsSection.jsx
│   │   │   └── ActionsSection.jsx
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   ├── index.html              # HTML template
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind configuration
│   ├── postcss.config.js       # PostCSS configuration
│   └── package.json            # Frontend dependencies
│
├── package.json                # Root package (scripts)
├── README.md                   # Main documentation
├── SETUP.md                    # Setup instructions
├── ARCHITECTURE.md             # This file
├── INTERVIEW_PREP.md           # Interview guide
├── PROJECT_SUMMARY.md          # Quick reference
├── CHECKLIST.md                # Pre-submission checklist
├── TROUBLESHOOTING.md          # Common issues
├── INSTALL.bat                 # Windows install script
├── START.bat                   # Windows start script
└── .gitignore                  # Git ignore rules
```

## Deployment Architecture (Future)

```
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ HTTPS
                             │
┌────────────────────────────▼────────────────────────────────┐
│                    VERCEL / NETLIFY                          │
│                   (Frontend Hosting)                         │
│                  React App (Static Files)                    │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ API Calls
                             │
┌────────────────────────────▼────────────────────────────────┐
│                  RENDER / RAILWAY / HEROKU                   │
│                    (Backend Hosting)                         │
│                   Express API Server                         │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ Future: Connect to real APIs
                             │
┌────────────────────────────▼────────────────────────────────┐
│              REAL DATA SOURCES (Future)                      │
│  • Jira API (issues, cycle time)                            │
│  • GitHub API (PRs, lead time)                              │
│  • CI/CD API (deployments)                                  │
│  • Bug Tracking API (bugs)                                  │
└─────────────────────────────────────────────────────────────┘
```

## Security Considerations

### Current (MVP)
- No authentication (anyone can view any developer)
- No authorization (no role-based access)
- No data validation (trusts JSON files)
- No rate limiting
- No HTTPS (local development)

### Production Requirements
- Add authentication (OAuth, JWT)
- Add authorization (developers can only see their own data)
- Validate all inputs
- Add rate limiting
- Use HTTPS
- Sanitize data
- Add logging and monitoring
- Implement CORS properly
- Add API keys for external services

## Performance Considerations

### Current Performance
- All metrics calculated on-demand
- No caching
- Small dataset (4 developers, ~40 records)
- Fast enough for MVP

### Production Optimizations
- Cache calculated metrics (Redis)
- Pre-calculate metrics on data updates
- Paginate large datasets
- Use database indexes
- Implement lazy loading
- Add CDN for static assets
- Optimize bundle size
- Use React.memo for expensive components

## Scalability Considerations

### Current Limitations
- JSON files don't scale beyond ~100 developers
- No concurrent write handling
- No data partitioning
- Single server instance

### Production Scalability
- Use PostgreSQL or MongoDB
- Implement data partitioning by team/org
- Add load balancer
- Use microservices for different metrics
- Implement event-driven architecture
- Add message queue for async processing
- Use CDN for global distribution

---

**This architecture is designed for MVP speed and clarity, with a clear path to production scalability.**
