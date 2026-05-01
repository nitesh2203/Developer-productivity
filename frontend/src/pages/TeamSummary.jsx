import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading team summary...</p>
        </div>
      </div>
    );
  }

  const { teamMetrics, averages, totalDevelopers } = teamData;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Summary</h1>
        <p className="text-gray-600">Overview of {totalDevelopers} developers</p>
      </div>

      {/* Team Averages */}
      <div className="mb-8 bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Team Averages</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {averages.leadTime.toFixed(1)}
            </div>
            <div className="text-xs text-gray-600 mt-1">Lead Time (days)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {averages.cycleTime.toFixed(1)}
            </div>
            <div className="text-xs text-gray-600 mt-1">Cycle Time (days)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {(averages.bugRate * 100).toFixed(0)}%
            </div>
            <div className="text-xs text-gray-600 mt-1">Bug Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {averages.deploymentFrequency.toFixed(0)}
            </div>
            <div className="text-xs text-gray-600 mt-1">Total Deployments</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {averages.prThroughput.toFixed(0)}
            </div>
            <div className="text-xs text-gray-600 mt-1">Total PRs</div>
          </div>
        </div>
      </div>

      {/* Individual Developer Cards */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Individual Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamMetrics.map(({ developer, metrics }) => (
            <Link
              key={developer.id}
              to={`/developer/${developer.id}`}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{developer.name}</h3>
                  <p className="text-sm text-gray-600">{developer.role}</p>
                </div>
                <div className="text-2xl">👤</div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-lg font-semibold text-blue-600">
                    {metrics.leadTime}
                  </div>
                  <div className="text-xs text-gray-500">Lead Time</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-green-600">
                    {metrics.cycleTime}
                  </div>
                  <div className="text-xs text-gray-500">Cycle Time</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-red-600">
                    {(metrics.bugRate * 100).toFixed(0)}%
                  </div>
                  <div className="text-xs text-gray-500">Bug Rate</div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm">
                <span className="text-gray-600">
                  {metrics.deploymentFrequency} deployments
                </span>
                <span className="text-gray-600">
                  {metrics.prThroughput} PRs
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeamSummary;
