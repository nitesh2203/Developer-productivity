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

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const TARGETS = {
  leadTime: 2,
  cycleTime: 3,
  bugRate: 0.1,
  deploymentFrequency: 10,
  prThroughput: 10
};

const METRIC_LABELS = {
  leadTime: 'Lead Time',
  cycleTime: 'Cycle Time',
  bugRate: 'Bug Rate',
  deploymentFrequency: 'Deployments',
  prThroughput: 'PR Throughput'
};

const METRIC_UNITS = {
  leadTime: 'days',
  cycleTime: 'days',
  bugRate: '%',
  deploymentFrequency: 'count',
  prThroughput: 'count'
};

const METRIC_DIRECTION = {
  leadTime: 'down',
  cycleTime: 'down',
  bugRate: 'down',
  deploymentFrequency: 'up',
  prThroughput: 'up'
};

const parseDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const isCompletedIssue = (status) => {
  if (!status) return false;
  const normalized = String(status).toLowerCase();
  return ['done', 'completed', 'closed', 'finished'].includes(normalized);
};

const isMergedPR = (pr) => {
  const status = String(pr.status || '').toLowerCase();
  return status === 'merged' || Boolean(pr.mergedDate);
};

const isSuccessfulDeployment = (deployment) => {
  const status = String(deployment.status || '').toLowerCase();
  return status === 'success' || status === 'deployed' || Boolean(deployment.deployedDate);
};

const isDateInMonth = (date, monthString) => {
  if (!date || !monthString) return true;
  const month = parseDate(`${monthString}-01T00:00:00Z`);
  if (!month) return true;
  return date.getUTCFullYear() === month.getUTCFullYear() && date.getUTCMonth() === month.getUTCMonth();
};

const getIssueDurationDays = (issue) => {
  const start = parseDate(issue.workStartTimestamp || issue.workStart || issue.startDate || issue.startTimestamp);
  const end = parseDate(issue.workEndTimestamp || issue.workEnd || issue.doneDate || issue.endTimestamp);
  if (!start || !end) return null;
  return (end - start) / MS_PER_DAY;
};

const getDeploymentForPR = (pr, deployments) => {
  if (!pr || !deployments) return null;
  return deployments.find((deployment) => {
    if (deployment.prId && pr.prId) return deployment.prId === pr.prId;
    if (deployment.prId && pr.id) return deployment.prId === pr.id;
    return false;
  });
};

export function getMetricStatus(metricName, actual) {
  const target = TARGETS[metricName];
  const direction = METRIC_DIRECTION[metricName];
  if (direction === 'down') {
    if (actual <= target) return 'Good';
    if (actual <= target * 2) return 'Average';
    return 'Needs Improvement';
  }

  if (direction === 'up') {
    if (actual >= target) return 'Good';
    if (actual >= target / 2) return 'Average';
    return 'Needs Improvement';
  }

  return 'Average';
}

export function buildMetricsOverviewData(metrics) {
  return Object.keys(TARGETS).map((key) => {
    const actual = key === 'bugRate' ? parseFloat((metrics[key] * 100).toFixed(2)) : metrics[key];
    return {
      name: METRIC_LABELS[key],
      key,
      actual,
      target: key === 'bugRate' ? TARGETS[key] * 100 : TARGETS[key],
      unit: METRIC_UNITS[key],
      status: getMetricStatus(key, metrics[key])
    };
  });
}

export function calculateMetricsFromRawData(raw = {}) {
  const month = raw.month || null;
  const pullRequestsInput = Array.isArray(raw.pullRequests) ? raw.pullRequests : [];
  const deploymentsInput = Array.isArray(raw.deployments) ? raw.deployments : [];
  const issuesInput = Array.isArray(raw.issues) ? raw.issues : [];
  const bugsInput = Array.isArray(raw.bugs) ? raw.bugs : [];

  const prList = pullRequestsInput.filter((pr) => isMergedPR(pr) && isDateInMonth(parseDate(pr.mergedDate || pr.openedDate), month));
  const deploymentList = deploymentsInput.filter((deployment) => isSuccessfulDeployment(deployment) && isDateInMonth(parseDate(deployment.deployedDate), month));
  const issueList = issuesInput.filter((issue) => isCompletedIssue(issue.status) && isDateInMonth(parseDate(issue.doneDate || issue.workEndTimestamp || issue.endTimestamp), month));
  const bugList = bugsInput.filter((bug) => isDateInMonth(parseDate(bug.foundDate || bug.reportedDate), month));

  const leadTimes = prList
    .map((pr) => {
      const deployment = getDeploymentForPR(pr, deploymentList);
      const opened = parseDate(pr.openedDate || pr.createdDate || pr.openDate);
      const deployed = deployment ? parseDate(deployment.deployedDate || deployment.date) : null;
      if (!opened || !deployed) return null;
      return (deployed - opened) / MS_PER_DAY;
    })
    .filter((value) => value !== null && value >= 0);

  const leadTime = leadTimes.length > 0 ? leadTimes.reduce((sum, value) => sum + value, 0) / leadTimes.length : 0;

  const cycleTimes = issueList
    .map((issue) => getIssueDurationDays(issue))
    .filter((value) => value !== null && value >= 0);

  const cycleTime = cycleTimes.length > 0 ? cycleTimes.reduce((sum, value) => sum + value, 0) / cycleTimes.length : 0;

  const totalIssues = issueList.length > 0 ? issueList.length : typeof raw.totalIssues === 'number' ? raw.totalIssues : 0;
  const bugRate = totalIssues > 0 ? bugList.length / totalIssues : 0;
  const deploymentFrequency = deploymentList.length;
  const prThroughput = prList.length;

  return {
    leadTime: parseFloat(leadTime.toFixed(2)),
    cycleTime: parseFloat(cycleTime.toFixed(2)),
    bugRate: parseFloat(bugRate.toFixed(2)),
    deploymentFrequency,
    prThroughput,
    completedIssues: totalIssues,
    totalBugs: bugList.length
  };
}

/**
 * Calculate the 5 key metrics for a developer
 * @param {string} developerId 
 * @returns {Object} metrics object
 */
export function calculateMetrics(developerId) {
  const devIssues = issues.filter((i) => i.developerId === developerId && isCompletedIssue(i.status));
  const devPRs = pullRequests.filter((pr) => pr.developerId === developerId && isMergedPR(pr));
  const devDeployments = deployments.filter((d) => d.developerId === developerId && isSuccessfulDeployment(d));
  const devBugs = bugs.filter((b) => b.developerId === developerId);

  return calculateMetricsFromRawData({
    pullRequests: devPRs,
    deployments: devDeployments,
    issues: devIssues,
    bugs: devBugs
  });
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

  if (metrics.leadTime < TARGETS.leadTime) {
    insights.leadTimeInsight = '✅ Excellent! Your changes reach production quickly, showing efficient CI/CD and review processes.';
  } else if (metrics.leadTime < TARGETS.leadTime * 2) {
    insights.leadTimeInsight = '⚠️ Moderate lead time. Consider if PRs are waiting too long for review or if deployment pipelines could be faster.';
  } else {
    insights.leadTimeInsight = '🔴 High lead time suggests bottlenecks in code review, testing, or deployment. This delays value delivery.';
  }

  if (metrics.cycleTime < TARGETS.cycleTime) {
    insights.cycleTimeInsight = '✅ Great velocity! You\'re completing work quickly from start to finish.';
  } else if (metrics.cycleTime < TARGETS.cycleTime * 2) {
    insights.cycleTimeInsight = '⚠️ Moderate cycle time. Tasks are taking about a week. Consider breaking down larger tasks.';
  } else {
    insights.cycleTimeInsight = '🔴 Long cycle time indicates tasks may be too large, blocked, or scope is expanding mid-work.';
  }

  if (metrics.bugRate < TARGETS.bugRate) {
    insights.bugRateInsight = '✅ Low bug rate! Your code quality is strong, with minimal production issues.';
  } else if (metrics.bugRate < TARGETS.bugRate * 3) {
    insights.bugRateInsight = '⚠️ Moderate bug rate. Some issues are escaping to production. Consider more thorough testing.';
  } else {
    insights.bugRateInsight = '🔴 High bug rate suggests quality issues. More testing, code review, or smaller changes may help.';
  }

  if (metrics.deploymentFrequency >= TARGETS.deploymentFrequency) {
    insights.deploymentInsight = '✅ High deployment frequency! You\'re shipping value continuously.';
  } else if (metrics.deploymentFrequency >= TARGETS.deploymentFrequency / 2) {
    insights.deploymentInsight = '⚠️ Moderate deployment frequency. You\'re shipping regularly but could increase cadence.';
  } else {
    insights.deploymentInsight = '🔴 Low deployment frequency. Consider smaller, more frequent releases to reduce risk and get faster feedback.';
  }

  if (metrics.prThroughput >= TARGETS.prThroughput) {
    insights.prInsight = '✅ High PR throughput! You\'re consistently delivering completed work.';
  } else if (metrics.prThroughput >= TARGETS.prThroughput / 2) {
    insights.prInsight = '⚠️ Moderate PR throughput. You\'re making steady progress.';
  } else {
    insights.prInsight = '🔴 Low PR throughput may indicate large PRs, blockers, or work not being merged regularly.';
  }

  const goodMetrics = [
    metrics.leadTime < TARGETS.leadTime,
    metrics.cycleTime < TARGETS.cycleTime,
    metrics.bugRate < TARGETS.bugRate,
    metrics.deploymentFrequency >= TARGETS.deploymentFrequency,
    metrics.prThroughput >= TARGETS.prThroughput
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

  if (metrics.leadTime >= TARGETS.leadTime * 2) {
    actions.push({
      priority: 'high',
      category: 'Lead Time',
      action: 'Review PR approval process',
      description: 'Your PRs are taking 5+ days to deploy. Talk to your team about faster review cycles or consider smaller PRs.',
      icon: '⏱️'
    });
  } else if (metrics.leadTime >= TARGETS.leadTime) {
    actions.push({
      priority: 'medium',
      category: 'Lead Time',
      action: 'Optimize deployment pipeline',
      description: 'Look for ways to speed up CI/CD. Can tests run in parallel? Are there unnecessary manual approval steps?',
      icon: '🚀'
    });
  }

  if (metrics.cycleTime >= TARGETS.cycleTime * 2) {
    actions.push({
      priority: 'high',
      category: 'Cycle Time',
      action: 'Break down large tasks',
      description: 'Tasks are taking over a week. Try splitting them into smaller, shippable increments of 1-3 days.',
      icon: '✂️'
    });
  }

  if (metrics.bugRate >= TARGETS.bugRate * 3) {
    actions.push({
      priority: 'high',
      category: 'Quality',
      action: 'Increase test coverage',
      description: 'High bug rate detected. Add more unit tests, integration tests, or request more thorough code reviews.',
      icon: '🐛'
    });
  } else if (metrics.bugRate >= TARGETS.bugRate) {
    actions.push({
      priority: 'medium',
      category: 'Quality',
      action: 'Review testing strategy',
      description: 'Some bugs are escaping. Consider edge cases and add tests for common failure scenarios.',
      icon: '🧪'
    });
  }

  if (metrics.deploymentFrequency < TARGETS.deploymentFrequency / 2) {
    actions.push({
      priority: 'medium',
      category: 'Deployment',
      action: 'Ship smaller, more often',
      description: 'Low deployment frequency increases risk. Aim for smaller changes that can be deployed more frequently.',
      icon: '📦'
    });
  }

  if (metrics.prThroughput < TARGETS.prThroughput / 2) {
    actions.push({
      priority: 'medium',
      category: 'Throughput',
      action: 'Reduce PR size or unblock work',
      description: 'Low PR throughput. Are PRs too large? Are you blocked? Consider pairing or asking for help.',
      icon: '🔄'
    });
  }

  if (actions.length === 0) {
    actions.push({
      priority: 'low',
      category: 'Continuous Improvement',
      action: 'Maintain momentum',
      description: 'Great work! Keep up the current pace and quality. Consider mentoring others or taking on stretch goals.',
      icon: '⭐'
    });
  }

  const priorityOrder = { high: 1, medium: 2, low: 3 };
  return actions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}
