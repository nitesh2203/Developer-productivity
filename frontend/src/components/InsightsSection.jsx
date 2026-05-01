function InsightsSection({ insights }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        💡 What This Means
      </h2>
      <p className="text-gray-600 mb-6">
        Understanding the story behind your metrics helps you make better decisions about where to focus your efforts.
      </p>
      <div className="space-y-4">
        <InsightItem
          title="Lead Time"
          content={insights.leadTimeInsight}
        />
        <InsightItem
          title="Cycle Time"
          content={insights.cycleTimeInsight}
        />
        <InsightItem
          title="Bug Rate"
          content={insights.bugRateInsight}
        />
        <InsightItem
          title="Deployment Frequency"
          content={insights.deploymentInsight}
        />
        <InsightItem
          title="PR Throughput"
          content={insights.prInsight}
        />
      </div>
    </div>
  );
}

function InsightItem({ title, content }) {
  return (
    <div className="border-l-4 border-blue-500 pl-4 py-2">
      <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
      <p className="text-gray-700 text-sm">{content}</p>
    </div>
  );
}

export default InsightsSection;
