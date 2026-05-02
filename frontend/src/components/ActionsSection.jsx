function ActionsSection({ actions }) {
  const priorityStyles = {
    high: {
      border: 'border-red-300 dark:border-red-700',
      bg: 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20',
      text: 'text-red-900 dark:text-red-100',
      badge: 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200'
    },
    medium: {
      border: 'border-yellow-300 dark:border-yellow-700',
      bg: 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20',
      text: 'text-yellow-900 dark:text-yellow-100',
      badge: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200'
    },
    low: {
      border: 'border-green-300 dark:border-green-700',
      bg: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20',
      text: 'text-green-900 dark:text-green-100',
      badge: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200'
    }
  };

  const priorityOrder = { high: 1, medium: 2, low: 3 };
  const sortedActions = [...actions].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return (
    <div className="card shadow-lg">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
          <span className="text-white text-lg">🎯</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What You Should Do Next
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Practical, actionable steps to improve your productivity
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {sortedActions.map((action, index) => {
          const style = priorityStyles[action.priority];
          return (
            <div
              key={index}
              className={`border-2 ${style.border} ${style.bg} rounded-xl p-6 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-white/80 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">{action.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100">{action.action}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full font-bold ${style.badge} shadow-sm`}>
                        {action.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{action.category}</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-base">{action.description}</p>
              {action.expectedImpact && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">Expected Impact:</span> {action.expectedImpact}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ActionsSection;
