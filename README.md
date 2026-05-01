# Developer Productivity MVP 📊

A full-stack web application that helps developers move from raw metrics to better understanding and actionable insights.

## 🎯 Problem Statement

Developers and managers can see metrics like lead time, cycle time, deployment frequency, bug rate, and PR throughput. However, **metrics alone don't explain what's happening or what to do next**. This MVP bridges that gap by:

1. **Showing metrics** - Display the 5 key productivity metrics
2. **Interpreting the story** - Explain what the metrics mean in context
3. **Suggesting actions** - Provide 1-2 practical next steps to improve

## 🏗️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **React Router** - Client-side routing

### Backend
- **Node.js + Express** - REST API server
- **JSON file storage** - Simple data persistence

### Architecture
```
┌─────────────┐      HTTP/REST      ┌─────────────┐
│   React     │ ◄─────────────────► │   Express   │
│  Frontend   │      (Port 3000)    │   Backend   │
│  (Vite)     │                     │  (Port 3001)│
└─────────────┘                     └──────┬──────┘
                                           │
                                           ▼
                                    ┌─────────────┐
                                    │ JSON Files  │
                                    │  (Data)     │
                                    └─────────────┘
```

## 📊 The 5 Metrics

| Metric | Definition |
|--------|------------|
| **Lead Time for Changes** | Average time from PR opened to successful production deployment |
| **Cycle Time** | Average time from issue moved to In Progress to issue marked Done |
| **Bug Rate** | Escaped production bugs found in the month ÷ issues completed in the month |
| **Deployment Frequency** | Count of successful production deployments in the month |
| **PR Throughput** | Count of merged pull requests in the month |

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone or download this project**

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   This installs dependencies for root, backend, and frontend.

   Or install manually:
   ```bash
   # Root dependencies
   npm install

   # Backend dependencies
   cd backend
   npm install
   cd ..

   # Frontend dependencies
   cd frontend
   npm install
   cd ..
   ```

### Running the Application

**Option 1: Run everything together (recommended)**
```bash
npm run dev
```
This starts both backend (port 3001) and frontend (port 3000) concurrently.

**Option 2: Run separately**

Terminal 1 - Backend:
```bash
npm run server
```

Terminal 2 - Frontend:
```bash
npm run client
```

### Access the Application
Open your browser to: **http://localhost:3000**

## 📁 Project Structure

```
developer-productivity-mvp/
├── backend/
│   ├── server.js                 # Express API server
│   ├── services/
│   │   ├── metricsService.js     # Metric calculation & insights logic
│   │   └── developerService.js   # Developer data access
│   ├── data/
│   │   ├── developers.json       # Developer profiles
│   │   ├── issues.json           # Jira-like issue data
│   │   ├── pullRequests.json     # PR data
│   │   ├── deployments.json      # CI/CD deployment data
│   │   └── bugs.json             # Production bug data
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # React entry point
│   │   ├── pages/
│   │   │   ├── DeveloperSelector.jsx    # Home page
│   │   │   ├── DeveloperDashboard.jsx   # IC dashboard
│   │   │   └── TeamSummary.jsx          # Manager view
│   │   └── components/
│   │       ├── Navigation.jsx
│   │       ├── MetricsCard.jsx
│   │       ├── MetricsChart.jsx
│   │       ├── InsightsSection.jsx
│   │       └── ActionsSection.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json                  # Root package with scripts
└── README.md
```

## 🎨 Features

### 1. Developer Selection Page
- View all developers in the system
- See basic info (name, role, team)
- Click to view detailed dashboard

### 2. Individual Contributor (IC) Dashboard
- **Metrics Display**: 5 key metrics with visual cards
- **Metrics Chart**: Bar chart visualization
- **Insights Section**: Interpretation of what each metric means
- **Actions Section**: Prioritized, actionable next steps

### 3. Team Summary (Manager View)
- Team-wide metric averages
- Individual developer performance cards
- Quick navigation to individual dashboards

## 🧠 How Insights Work

The backend analyzes metrics and generates contextual insights:

**Example for Lead Time:**
- < 2 days: ✅ "Excellent! Changes reach production quickly"
- 2-5 days: ⚠️ "Moderate. Consider if PRs wait too long for review"
- \> 5 days: 🔴 "High lead time suggests bottlenecks in review or deployment"

## 🎯 Actionable Steps Logic

The system prioritizes actions based on metric thresholds:

- **High Priority**: Critical issues (e.g., bug rate > 30%, lead time > 5 days)
- **Medium Priority**: Areas for improvement
- **Low Priority**: Maintenance and continuous improvement

Each action includes:
- Priority level
- Category (Lead Time, Quality, Deployment, etc.)
- Specific action to take
- Detailed description of why and how

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/developers` | GET | List all developers |
| `/api/developers/:id` | GET | Get developer by ID |
| `/api/metrics/:developerId` | GET | Get metrics for a developer |
| `/api/insights/:developerId` | GET | Get insights for a developer |
| `/api/actions/:developerId` | GET | Get actionable steps |
| `/api/dashboard/:developerId` | GET | Get complete dashboard data |
| `/api/team-summary` | GET | Get team-wide summary |

## 🧪 Sample Data

The project includes sample data for 4 developers:
- **Sarah Chen** (DEV001) - Senior Engineer, Platform Team
- **Marcus Johnson** (DEV002) - Engineer, Platform Team
- **Priya Patel** (DEV003) - Senior Engineer, Frontend Team
- **Alex Rivera** (DEV004) - Staff Engineer, Backend Team

Each has realistic issues, PRs, deployments, and bugs for April 2024.

## 🎓 Design Decisions

### Why This Scope?
- **Focused MVP**: One clear user journey (IC view) with optional manager view
- **Actionable over comprehensive**: Better to do one thing well than many things poorly
- **Explainable**: Every metric has context and suggested actions

### Why These Technologies?
- **React + Vite**: Fast development, modern tooling, widely used
- **Tailwind CSS**: Rapid UI development without custom CSS
- **JSON storage**: Simple, no database setup needed, easy to understand
- **Express**: Minimal backend, clear API structure

### What Would I Add Next?
1. **Historical trends** - Track metrics over time
2. **Team comparisons** - Benchmark against team averages
3. **Custom thresholds** - Let teams define their own "good" metrics
4. **Filtering** - By date range, team, or project
5. **Export** - PDF reports or CSV data

## 🎤 Interview Preparation

### Key Points to Explain

1. **Problem Understanding**
   - Metrics without context don't drive action
   - Developers need interpretation + next steps
   - This MVP focuses on that gap

2. **Product Thinking**
   - Started with user journey (IC view)
   - Prioritized insights and actions over more metrics
   - Manager view is lightweight addition

3. **Technical Choices**
   - Simple architecture for MVP speed
   - Clear separation: data → backend → frontend
   - Metric calculation logic is isolated and testable

4. **Metric Calculation**
   - Lead Time: PR open date → deployment date
   - Cycle Time: Issue start → issue done
   - Bug Rate: bugs / completed issues
   - Can explain the logic and tradeoffs

5. **Insights Generation**
   - Threshold-based rules (< 2 days = good, etc.)
   - Could be ML-based in production
   - Contextual messages, not just red/yellow/green

## 📝 Notes

- This is a **prototype** for demonstration purposes
- Data is static (April 2024 sample data)
- In production, this would connect to real systems (Jira, GitHub, CI/CD)
- Metric definitions are simplified per assignment requirements

## 🤝 Responsible AI Use

This project was built with AI assistance for:
- Understanding developer productivity concepts
- Generating sample data structures
- Scaffolding React components
- Debugging and testing

All code is understood and can be explained in detail during the interview.

## 📧 Questions?

If you have questions about the implementation, design decisions, or how to run the project, please reach out!

---

**Built with ❤️ for the Developer Productivity Intern Assignment**
