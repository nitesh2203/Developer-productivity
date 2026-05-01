function ActionsSection({ actions }) {
  const priorityColors = {
    high: 'bg-red-50 border-red-300 text-red-900',
    medium: 'bg-yellow-50 border-yellow-300 text-yellow-900',
    low: 'bg-green-50 border-green-300 text-green-900'
  };

  const priorityBadges = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        🎯 What You Should Do Next
      </h2>
      <p className="text-gray-600 mb-6">
        Practical, actionable steps to improve your metrics and productivity.
      </p>
      <div className="space-y-4">
        {actions.map((action, index) => (
          <div
            key={index}
            className={`border-2 rounded-lg p-5 ${priorityColors[action.priority]}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{action.icon}</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg">{action.action}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${priorityBadges[action.priority]}`}>
                      {action.priority.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs font-medium opacity-75">{action.category}</p>
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">{action.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActionsSection;
