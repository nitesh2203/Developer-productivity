import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function DeveloperSelector() {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/developers')
      .then(res => res.json())
      .then(data => {
        setDevelopers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching developers:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading developers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Developer Productivity Dashboard
        </h1>
        <p className="text-lg text-gray-600">
          Select a developer to view their metrics, insights, and actionable next steps
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {developers.map(dev => (
          <button
            key={dev.id}
            onClick={() => navigate(`/developer/${dev.id}`)}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 text-left"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {dev.name}
                </h3>
                <p className="text-sm text-gray-600 mb-1">{dev.role}</p>
                <p className="text-sm text-gray-500">{dev.team} Team</p>
              </div>
              <div className="text-3xl">👤</div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Joined: {new Date(dev.joinDate).toLocaleDateString()}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-blue-900 mb-2">
          💡 About This Dashboard
        </h2>
        <p className="text-blue-800 text-sm">
          This MVP helps developers move from raw metrics to better understanding and action. 
          View your 5 key metrics, understand what they mean, and get practical next steps to improve.
        </p>
      </div>
    </div>
  );
}

export default DeveloperSelector;
