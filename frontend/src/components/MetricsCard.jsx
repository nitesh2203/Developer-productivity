function MetricsCard({ title, value, description, insight, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-900',
    green: 'bg-green-50 border-green-200 text-green-900',
    red: 'bg-red-50 border-red-200 text-red-900',
    purple: 'bg-purple-50 border-purple-200 text-purple-900',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-900'
  };

  const headerColors = {
    blue: 'text-blue-700',
    green: 'text-green-700',
    red: 'text-red-700',
    purple: 'text-purple-700',
    yellow: 'text-yellow-700'
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <h3 className={`text-sm font-semibold mb-2 ${headerColors[color]}`}>
        {title}
      </h3>
      <div className="text-3xl font-bold text-gray-900 mb-2">{value}</div>
      <p className="text-xs text-gray-500 mb-4">{description}</p>
      <div className={`${colorClasses[color]} border rounded-md p-3 text-sm`}>
        {insight}
      </div>
    </div>
  );
}

export default MetricsCard;
