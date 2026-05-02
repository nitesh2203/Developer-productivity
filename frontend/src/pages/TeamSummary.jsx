import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function MetricAverage({ value, unit, label, color, icon }) {
  const colorClasses = {
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-green-600 dark:text-green-400',
    red: 'text-red-600 dark:text-red-400',
    purple: 'text-purple-600 dark:text-purple-400',
    yellow: 'text-yellow-600 dark:text-yellow-400'
  };

  const bgClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20',
    green: 'bg-green-50 dark:bg-green-900/20',
    red: 'bg-red-50 dark:bg-red-900/20',
    purple: 'bg-purple-50 dark:bg-purple-900/20',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20'
  };

  return (
    <div className={`${bgClasses[color]} rounded-xl p-4 text-center hover:shadow-md transition-shadow`}>
      <div className="w-10 h-10 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-2 shadow-sm">
        <span className="text-lg">{icon}</span>
      </div>
      <div className={`text-2xl font-bold ${colorClasses[color]}`}>
        {value}{unit}
      </div>
      <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{label}</div>
    </div>
  );
}

function TeamSummary() {
  const [teamData, setTeamData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/team-summary')
      .then(res => res.json())
      .then(data => {
        setTeamData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching team summary:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 mx-auto"></div>
          <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium">Loading team summary...</p>
        </div>
      </div>
    );
  }

  const { teamMetrics, averages, totalDevelopers } = teamData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2 flex items-center">
                <span className="mr-3">👥</span>
                Team Summary
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">Overview of {totalDevelopers} developers</p>
            </div>
            <div className="hidden md:block">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalDevelopers}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Team Members</div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Averages */}
        <div className="mb-8 glass-effect rounded-2xl p-8 shadow-lg">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
              <span className="text-xl text-white">📊</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Team Averages</h2>
              <p className="text-gray-600">How your team performs across key metrics</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <MetricAverage
              value={averages.leadTime.toFixed(1)}
              unit="days"
              label="Lead Time"
              color="blue"
              icon="⏱️"
            />
            <MetricAverage
              value={averages.cycleTime.toFixed(1)}
              unit="days"
              label="Cycle Time"
              color="green"
              icon="🔄"
            />
            <MetricAverage
              value={(averages.bugRate * 100).toFixed(0)}
              unit="%"
              label="Bug Rate"
              color="red"
              icon="🐛"
            />
            <MetricAverage
              value={averages.deploymentFrequency.toFixed(0)}
              unit=""
              label="Deployments"
              color="purple"
              icon="🚀"
            />
            <MetricAverage
              value={averages.prThroughput.toFixed(0)}
              unit=""
              label="PRs"
              color="yellow"
              icon="📝"
            />
          </div>
        </div>

        {/* Individual Developer Cards */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
            <span className="mr-3">👤</span>
            Individual Performance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamMetrics.map(({ developer, metrics }, index) => (
              <Link
                key={developer.id}
                to={`/developer/${developer.id}`}
                className="metric-card group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {developer.name}
                    </h3>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">{developer.role}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{developer.team} Team</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <span className="text-2xl">👤</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center mb-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                    <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {metrics.leadTime}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Lead Time</div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                    <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                      {metrics.cycleTime}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Cycle Time</div>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3">
                    <div className="text-lg font-semibold text-red-600 dark:text-red-400">
                      {(metrics.bugRate * 100).toFixed(0)}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Bug Rate</div>
                  </div>
                </div>
                <div className="flex justify-between text-sm pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center">
                    <span className="mr-1">🚀</span>
                    {metrics.deploymentFrequency} deployments
                  </span>
                  <span className="text-gray-600 dark:text-gray-400 flex items-center">
                    <span className="mr-1">📝</span>
                    {metrics.prThroughput} PRs
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamSummary;
