import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MetricsCard from '../components/MetricsCard';
import InsightsSection from '../components/InsightsSection';
import ActionsSection from '../components/ActionsSection';
import MetricsChart from '../components/MetricsChart';

function DeveloperDashboard() {
  const { developerId } = useParams();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/dashboard/${developerId}`)
      .then(res => {
        if (!res.ok) throw new Error('Developer not found');
        return res.json();
      })
      .then(data => {
        setDashboardData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [developerId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 mx-auto"></div>
          <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
          <p className="text-red-800 dark:text-red-200 font-semibold mb-2">Error: {error}</p>
          <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to developer selection
          </Link>
        </div>
      </div>
    );
  }

  const { developer, metrics, insights, actions } = dashboardData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors mb-4 text-sm font-medium">
            <span className="mr-2">←</span>
            Back to all developers
          </Link>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl text-white">👤</span>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-1">{developer.name}</h1>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  {developer.role} • {developer.team} Team
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Joined {new Date(developer.joinDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{developer.activeProjects || 0}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Active Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{developer.totalCommits || 0}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Total Commits</div>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Insight */}
        <div className="mb-8 glass-effect rounded-2xl p-8 shadow-lg">
          <div className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
              <span className="text-xl text-white">📊</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                Overall Assessment
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">{insights.overall}</p>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
            <span className="mr-3">📈</span>
            Key Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MetricsCard
              title="Lead Time for Changes"
              value={`${metrics.leadTime} days`}
              description="PR opened → Production deployment"
              insight={insights.leadTimeInsight}
              color="blue"
            />
            <MetricsCard
              title="Cycle Time"
              value={`${metrics.cycleTime} days`}
              description="In Progress → Done"
              insight={insights.cycleTimeInsight}
              color="green"
            />
            <MetricsCard
              title="Bug Rate"
              value={`${(metrics.bugRate * 100).toFixed(0)}%`}
              description={`${metrics.totalBugs} bugs / ${metrics.completedIssues} issues`}
              insight={insights.bugRateInsight}
              color="red"
            />
            <MetricsCard
              title="Deployment Frequency"
              value={metrics.deploymentFrequency}
              description="Successful deployments this month"
              insight={insights.deploymentInsight}
              color="purple"
            />
            <MetricsCard
              title="PR Throughput"
              value={metrics.prThroughput}
              description="Merged PRs this month"
              insight={insights.prInsight}
              color="yellow"
            />
          </div>
        </div>

        {/* Metrics Visualization */}
        <div className="mb-8">
          <MetricsChart metrics={metrics} />
        </div>

        {/* Insights Section */}
        <div className="mb-8">
          <InsightsSection insights={insights} />
        </div>

        {/* Actionable Steps */}
        <div className="mb-8">
          <ActionsSection actions={actions} />
        </div>
      </div>
    </div>
  );
}

export default DeveloperDashboard;
