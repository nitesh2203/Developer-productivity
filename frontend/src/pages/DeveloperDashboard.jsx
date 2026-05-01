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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-800 font-semibold mb-2">Error: {error}</p>
          <Link to="/" className="text-blue-600 hover:underline">
            ← Back to developer selection
          </Link>
        </div>
      </div>
    );
  }

  const { developer, metrics, insights, actions } = dashboardData;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/" className="text-blue-600 hover:underline text-sm mb-2 inline-block">
          ← Back to all developers
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{developer.name}</h1>
            <p className="text-gray-600 mt-1">
              {developer.role} • {developer.team} Team
            </p>
          </div>
          <div className="text-5xl">👤</div>
        </div>
      </div>

      {/* Overall Insight */}
      <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          📊 Overall Assessment
        </h2>
        <p className="text-gray-700 text-lg">{insights.overall}</p>
      </div>

      {/* Metrics Cards */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Metrics</h2>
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
  );
}

export default DeveloperDashboard;
