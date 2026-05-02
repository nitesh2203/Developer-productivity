function MetricsCard({ title, value, description, insight, color }) {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-100',
    green: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800 text-green-900 dark:text-green-100',
    red: 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800 text-red-900 dark:text-red-100',
    purple: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-100',
    yellow: 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800 text-yellow-900 dark:text-yellow-100'
  };

  const headerColors = {
    blue: 'text-blue-700 dark:text-blue-300',
    green: 'text-green-700 dark:text-green-300',
    red: 'text-red-700 dark:text-red-300',
    purple: 'text-purple-700 dark:text-purple-300',
    yellow: 'text-yellow-700 dark:text-yellow-300'
  };

  const iconMap = {
    blue: '⏱️',
    green: '🔄',
    red: '🐛',
    purple: '🚀',
    yellow: '📝'
  };

  return (
    <div className="metric-card group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className={`w-10 h-10 rounded-lg ${colorClasses[color]} flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-200`}>
            <span className="text-lg">{iconMap[color]}</span>
          </div>
          <div>
            <h3 className={`text-sm font-semibold mb-1 ${headerColors[color]}`}>
              {title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
          </div>
        </div>
      </div>

      <div className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 group-hover:scale-105 transition-transform duration-200">
        {value}
      </div>

      <div className={`${colorClasses[color]} border rounded-lg p-4 text-sm leading-relaxed`}>
        <div className="flex items-start">
          <span className="text-lg mr-2">💡</span>
          <span>{insight}</span>
        </div>
      </div>
    </div>
  );
}

export default MetricsCard;
