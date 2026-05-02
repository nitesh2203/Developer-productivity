function InsightsSection({ insights }) {
  return (
    <div className="card shadow-lg">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
          <span className="text-white text-lg">💡</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What This Means
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Understanding the story behind your metrics helps you make better decisions
          </p>
        </div>
      </div>
      <div className="space-y-6">
        <InsightItem
          title="Lead Time"
          content={insights.leadTimeInsight}
          icon="⏱️"
          color="blue"
        />
        <InsightItem
          title="Cycle Time"
          content={insights.cycleTimeInsight}
          icon="🔄"
          color="green"
        />
        <InsightItem
          title="Bug Rate"
          content={insights.bugRateInsight}
          icon="🐛"
          color="red"
        />
        <InsightItem
          title="Deployment Frequency"
          content={insights.deploymentInsight}
          icon="🚀"
          color="purple"
        />
        <InsightItem
          title="PR Throughput"
          content={insights.prInsight}
          icon="📝"
          color="yellow"
        />
      </div>
    </div>
  );
}

function InsightItem({ title, content, icon, color }) {
  const borderColors = {
    blue: 'border-blue-200 dark:border-blue-800',
    green: 'border-green-200 dark:border-green-800',
    red: 'border-red-200 dark:border-red-800',
    purple: 'border-purple-200 dark:border-purple-800',
    yellow: 'border-yellow-200 dark:border-yellow-800'
  };

  const bgColors = {
    blue: 'bg-blue-50 dark:bg-blue-900/20',
    green: 'bg-green-50 dark:bg-green-900/20',
    red: 'bg-red-50 dark:bg-red-900/20',
    purple: 'bg-purple-50 dark:bg-purple-900/20',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20'
  };

  return (
    <div className={`border-l-4 ${borderColors[color]} pl-6 py-4 ${bgColors[color]} rounded-r-lg`}>
      <div className="flex items-start">
        <span className="text-2xl mr-3 flex-shrink-0">{icon}</span>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2 text-lg">{title}</h4>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
}

export default InsightsSection;
