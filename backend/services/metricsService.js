import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load data files
const loadData = (filename) => {
  const filePath = path.join(__dirname, '../data', filename);
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
};

const issues = loadData('issues.json');
const pullRequests = loadData('pullRequests.json');
const deployments = loadData('deployments.json');
const bugs = loadData('bugs.json');

/**
 * Calculate the 5 key metrics for a developer
 * @param {string} developerId 
 * @returns {Object} metrics object
 */
export function calculateMetrics(developerId) {
  // Filter data for this developer
  const devIssues = issues.filter(i => i.developerId === developerId && i.status === 'Done');
  const devPRs = pullRequests.filter(pr => pr.developerId === developerId && pr.status === 'merged');
  const devDeployments = deployments.filter(d => d.developerId === developerId && d.status === 'success');
  const devBugs = bugs.filter(b => b.developerId === developerId);

  // 1. Lead Time for Changes
  // Average time from PR opened to successful production deployment
  let leadTime = 0;
  if (devPRs.length > 0) {
    const leadTimes = devPRs.map(pr => {
      const deployment = devDeployments.find(d => d.prId === pr.prId);
      if (deployment) {
        const prOpened = new Date(pr.openedDate);
        const deployed = new Date(deployment.deployedDate);
        return (deployed - prOpened) / (1000 * 60 * 60 * 24); // days
      }
      return 0;
    }).filter(lt => lt > 0);
    
    leadTime = leadTimes.length > 0 
      ? leadTimes.reduce((sum, lt) => sum + lt, 0) / leadTimes.length 
      : 0;
  }

  // 2. Cycle Time
  // Average time from issue moved to In Progress to issue marked Done
  let cycleTime = 0;
  if (devIssues.length > 0) {
    const cycleTimes = devIssues.map(issue => {
      const start = new Date(issue.startDate);
      const done = new Date(issue.doneDate);
      return (done - start) / (1000 * 60 * 60 * 24); // days
    });
    cycleTime = cycleTimes.reduce((sum, ct) => sum + ct, 0) / cycleTimes.length;
  }

  // 3. Bug Rate
  // Escaped production bugs found in the month divided by issues completed in the month
  const bugRate = devIssues.length > 0 ? devBugs.length / devIssues.length : 0;

  // 4. Deployment Frequency
  // Count of successful production deployments in the month
  const deploymentFrequency = devDeployments.length;

  // 5. PR Throughput
  // Count of merged pull requests in the month
  const prThroughput = devPRs.length;

  return {
    leadTime: parseFloat(leadTime.toFixed(2)),
    cycleTime: parseFloat(cycleTime.toFixed(2)),
    bugRate: parseFloat(bugRate.toFixed(2)),
    deploymentFrequency,
    prThroughput,
    // Additional context
    completedIssues: devIssues.length,
    totalBugs: devBugs.length
  };
}

/**
 * Generate insights based on metrics
 * @param {Object} metrics 
 * @returns {Object} insights
 */
export function getInsights(metrics) {
  const insights = {
    overall: '',
    leadTimeInsight: '',
    cycleTimeInsight: '',
    bugRateInsight: '',
    deploymentInsight: '',
    prInsight: ''
  };

  // Lead Time Insight
  if (metrics.leadTime < 2) {
    insights.leadTimeInsight = '✅ Excellent! Your changes reach production quickly, showing efficient CI/CD and review processes.';
  } else if (metrics.leadTime < 5) {
    insights.leadTimeInsight = '⚠️ Moderate lead time. Consider if PRs are waiting too long for review or if deployment pipelines could be faster.';
  } else {
    insights.leadTimeInsight = '🔴 High lead time suggests bottlenecks in code review, testing, or deployment. This delays value delivery.';
  }

  // Cycle Time Insight
  if (metrics.cycleTime < 3) {
    insights.cycleTimeInsight = '✅ Great velocity! You\'re completing work quickly from start to finish.';
  } else if (metrics.cycleTime < 7) {
    insights.cycleTimeInsight = '⚠️ Moderate cycle time. Tasks are taking about a week. Consider breaking down larger tasks.';
  } else {
    insights.cycleTimeInsight = '🔴 Long cycle time indicates tasks may be too large, blocked, or scope is expanding mid-work.';
  }

  // Bug Rate Insight
  if (metrics.bugRate < 0.1) {
    insights.bugRateInsight = '✅ Low bug rate! Your code quality is strong, with minimal production issues.';
  } else if (metrics.bugRate < 0.3) {
    insights.bugRateInsight = '⚠️ Moderate bug rate. Some issues are escaping to production. Consider more thorough testing.';
  } else {
    insights.bugRateInsight = '🔴 High bug rate suggests quality issues. More testing, code review, or smaller changes may help.';
  }

  // Deployment Frequency Insight
  if (metrics.deploymentFrequency >= 10) {
    insights.deploymentInsight = '✅ High deployment frequency! You\'re shipping value continuously.';
  } else if (metrics.deploymentFrequency >= 5) {
    insights.deploymentInsight = '⚠️ Moderate deployment frequency. You\'re shipping regularly but could increase cadence.';
  } else {
    insights.deploymentInsight = '🔴 Low deployment frequency. Consider smaller, more frequent releases to reduce risk and get faster feedback.';
  }

  // PR Throughput Insight
  if (metrics.prThroughput >= 10) {
    insights.prInsight = '✅ High PR throughput! You\'re consistently delivering completed work.';
  } else if (metrics.prThroughput >= 5) {
    insights.prInsight = '⚠️ Moderate PR throughput. You\'re making steady progress.';
  } else {
    insights.prInsight = '🔴 Low PR throughput may indicate large PRs, blockers, or work not being merged regularly.';
  }

  // Overall Assessment
  const goodMetrics = [
    metrics.leadTime < 2,
    metrics.cycleTime < 3,
    metrics.bugRate < 0.1,
    metrics.deploymentFrequency >= 10,
    metrics.prThroughput >= 10
  ].filter(Boolean).length;

  if (goodMetrics >= 4) {
    insights.overall = '🎉 Strong performance across the board! You\'re delivering quality work efficiently.';
  } else if (goodMetrics >= 2) {
    insights.overall = '📊 Mixed performance. Some areas are strong, but there\'s room for improvement in others.';
  } else {
    insights.overall = '⚠️ Several metrics suggest bottlenecks or quality issues. Focus on the actionable steps below.';
  }

  return insights;
}

/**
 * Generate actionable next steps based on metrics
 * @param {Object} metrics 
 * @returns {Array} array of action items
 */
export function getActionableSteps(metrics) {
  const actions = [];

  // Lead Time actions
  if (metrics.leadTime >= 5) {
    actions.push({
      priority: 'high',
      category: 'Lead Time',
      action: 'Review PR approval process',
      description: 'Your PRs are taking 5+ days to deploy. Talk to your team about faster review cycles or consider smaller PRs.',
      icon: '⏱️'
    });
  } else if (metrics.leadTime >= 2) {
    actions.push({
      priority: 'medium',
      category: 'Lead Time',
      action: 'Optimize deployment pipeline',
      description: 'Look for ways to speed up CI/CD. Can tests run in parallel? Are there unnecessary manual approval steps?',
      icon: '🚀'
    });
  }

  // Cycle Time actions
  if (metrics.cycleTime >= 7) {
    actions.push({
      priority: 'high',
      category: 'Cycle Time',
      action: 'Break down large tasks',
      description: 'Tasks are taking over a week. Try splitting them into smaller, shippable increments of 1-3 days.',
      icon: '✂️'
    });
  }

  // Bug Rate actions
  if (metrics.bugRate >= 0.3) {
    actions.push({
      priority: 'high',
      category: 'Quality',
      action: 'Increase test coverage',
      description: 'High bug rate detected. Add more unit tests, integration tests, or request more thorough code reviews.',
      icon: '🐛'
    });
  } else if (metrics.bugRate >= 0.1) {
    actions.push({
      priority: 'medium',
      category: 'Quality',
      action: 'Review testing strategy',
      description: 'Some bugs are escaping. Consider edge cases and add tests for common failure scenarios.',
      icon: '🧪'
    });
  }

  // Deployment Frequency actions
  if (metrics.deploymentFrequency < 5) {
    actions.push({
      priority: 'medium',
      category: 'Deployment',
      action: 'Ship smaller, more often',
      description: 'Low deployment frequency increases risk. Aim for smaller changes that can be deployed more frequently.',
      icon: '📦'
    });
  }

  // PR Throughput actions
  if (metrics.prThroughput < 5) {
    actions.push({
      priority: 'medium',
      category: 'Throughput',
      action: 'Reduce PR size or unblock work',
      description: 'Low PR throughput. Are PRs too large? Are you blocked? Consider pairing or asking for help.',
      icon: '🔄'
    });
  }

  // If everything is good
  if (actions.length === 0) {
    actions.push({
      priority: 'low',
      category: 'Continuous Improvement',
      action: 'Maintain momentum',
      description: 'Great work! Keep up the current pace and quality. Consider mentoring others or taking on stretch goals.',
      icon: '⭐'
    });
  }

  // Sort by priority
  const priorityOrder = { high: 1, medium: 2, low: 3 };
  return actions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}
