import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function DeveloperSelector() {
  const [developers, setDevelopers] = useState([]);
  const [filteredDevelopers, setFilteredDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/developers')
      .then(res => res.json())
      .then(data => {
        setDevelopers(data);
        setFilteredDevelopers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching developers:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const filtered = developers.filter(dev =>
      dev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.team.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDevelopers(filtered);
  }, [searchTerm, developers]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 mx-auto"></div>
          <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium">Loading developers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium mb-6">
            🚀 Developer Productivity Dashboard
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
            Unlock Your Team's
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Full Potential</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transform raw metrics into actionable insights. Select a developer to explore their performance,
            understand key trends, and discover practical steps for improvement.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-gray-400 dark:text-gray-500">🔍</span>
            </div>
            <input
              type="text"
              placeholder="Search developers, roles, or teams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>

        {/* Developer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredDevelopers.map((dev, index) => (
            <button
              key={dev.id}
              onClick={() => navigate(`/developer/${dev.id}`)}
              className="metric-card text-left group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {dev.name}
                  </h3>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">{dev.role}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{dev.team} Team</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <span className="text-2xl">👤</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-700">
                <span>Joined {new Date(dev.joinDate).toLocaleDateString()}</span>
                <span className="text-blue-600 dark:text-blue-400 font-medium">View Dashboard →</span>
              </div>
            </button>
          ))}
        </div>

        {/* Info Section */}
        <div className="glass-effect rounded-2xl p-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              💡 How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Track Metrics</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Monitor key performance indicators across your development workflow</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💡</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Gain Insights</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Understand what your metrics mean and identify improvement opportunities</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Take Action</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Get practical, prioritized steps to boost your productivity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeveloperSelector;
