import express from 'express';
import cors from 'cors';
import { calculateMetrics, calculateMetricsFromRawData, buildMetricsOverviewData, getInsights, getActionableSteps } from './services/metricsService.js';
import { createUser, authenticateUser } from './services/userStore.js';
import { getDevelopers, getDeveloperById } from './services/developerService.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('Developer Productivity API is running');
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Developer Productivity API is running' });
});

// Authentication routes
app.post('/api/auth/signup', (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = createUser({ name, email, password });
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    };
    res.status(201).json({ message: 'Account created successfully.', user: safeUser });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/signin', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = authenticateUser(email, password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    };
    res.json({ message: 'Signed in successfully.', user: safeUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all developers
app.get('/api/developers', (req, res) => {
  try {
    const developers = getDevelopers();
    res.json(developers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get developer by ID
app.get('/api/developers/:id', (req, res) => {
  try {
    const developer = getDeveloperById(req.params.id);
    if (!developer) {
      return res.status(404).json({ error: 'Developer not found' });
    }
    res.json(developer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get metrics for a specific developer
app.get('/api/metrics/:developerId', (req, res) => {
  try {
    const { developerId } = req.params;
    const metrics = calculateMetrics(developerId);
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get insights for a developer's metrics
app.get('/api/insights/:developerId', (req, res) => {
  try {
    const { developerId } = req.params;
    const metrics = calculateMetrics(developerId);
    const insights = getInsights(metrics);
    res.json(insights);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get actionable steps for a developer
app.get('/api/actions/:developerId', (req, res) => {
  try {
    const { developerId } = req.params;
    const metrics = calculateMetrics(developerId);
    const actions = getActionableSteps(metrics);
    res.json(actions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get complete dashboard data for a developer
app.get('/api/dashboard/:developerId', (req, res) => {
  try {
    const { developerId } = req.params;
    const developer = getDeveloperById(developerId);
    
    if (!developer) {
      return res.status(404).json({ error: 'Developer not found' });
    }

    const metrics = calculateMetrics(developerId);
    const insights = getInsights(metrics);
    const actions = getActionableSteps(metrics);

    res.json({
      developer,
      metrics,
      insights,
      actions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Calculate metrics from dynamic raw input
app.post('/api/metrics/dynamic', (req, res) => {
  try {
    const payload = req.body;
    const metrics = calculateMetricsFromRawData(payload);
    const insights = getInsights(metrics);
    const actions = getActionableSteps(metrics);
    const graphData = buildMetricsOverviewData(metrics);

    const status = graphData.reduce((acc, item) => {
      acc[item.key] = item.status;
      return acc;
    }, {});

    res.json({
      employee: payload.employee || null,
      metrics,
      status,
      graphData,
      insights,
      actions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get team summary (for manager view)
app.get('/api/team-summary', (req, res) => {
  try {
    const developers = getDevelopers();
    const teamMetrics = developers.map(dev => ({
      developer: dev,
      metrics: calculateMetrics(dev.id)
    }));

    // Calculate team averages
    const avgMetrics = {
      leadTime: teamMetrics.reduce((sum, tm) => sum + tm.metrics.leadTime, 0) / teamMetrics.length,
      cycleTime: teamMetrics.reduce((sum, tm) => sum + tm.metrics.cycleTime, 0) / teamMetrics.length,
      bugRate: teamMetrics.reduce((sum, tm) => sum + tm.metrics.bugRate, 0) / teamMetrics.length,
      deploymentFrequency: teamMetrics.reduce((sum, tm) => sum + tm.metrics.deploymentFrequency, 0),
      prThroughput: teamMetrics.reduce((sum, tm) => sum + tm.metrics.prThroughput, 0)
    };

    res.json({
      teamMetrics,
      averages: avgMetrics,
      totalDevelopers: developers.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
