import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function MetricsChart({ metrics }) {
  const chartData = [
    {
      name: 'Lead Time',
      value: metrics.leadTime,
      unit: 'days',
      target: 2,
      fill: '#3B82F6'
    },
    {
      name: 'Cycle Time',
      value: metrics.cycleTime,
      unit: 'days',
      target: 3,
      fill: '#10B981'
    },
    {
      name: 'Bug Rate',
      value: (metrics.bugRate * 100),
      unit: '%',
      target: 10,
      fill: '#EF4444'
    },
    {
      name: 'Deployments',
      value: metrics.deploymentFrequency,
      unit: 'count',
      target: 10,
      fill: '#8B5CF6'
    },
    {
      name: 'PR Throughput',
      value: metrics.prThroughput,
      unit: 'count',
      target: 10,
      fill: '#F59E0B'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        📈 Metrics Overview
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
                    <p className="font-semibold">{data.name}</p>
                    <p className="text-sm">
                      Value: <span className="font-bold">{data.value.toFixed(2)}</span> {data.unit}
                    </p>
                    <p className="text-sm text-gray-600">
                      Target: {data.target} {data.unit}
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Bar dataKey="value" name="Current Value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MetricsChart;
