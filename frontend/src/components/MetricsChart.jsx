import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';
import { useState } from 'react';

function MetricsChart({ metrics }) {
  const [chartType, setChartType] = useState('bar');

  const chartData = [
    {
      name: 'Lead Time',
      value: metrics.leadTime,
      unit: 'days',
      target: 2,
      fill: '#3B82F6',
      trend: 'up'
    },
    {
      name: 'Cycle Time',
      value: metrics.cycleTime,
      unit: 'days',
      target: 3,
      fill: '#10B981',
      trend: 'down'
    },
    {
      name: 'Bug Rate',
      value: (metrics.bugRate * 100),
      unit: '%',
      target: 10,
      fill: '#EF4444',
      trend: 'up'
    },
    {
      name: 'Deployments',
      value: metrics.deploymentFrequency,
      unit: 'count',
      target: 10,
      fill: '#8B5CF6',
      trend: 'up'
    },
    {
      name: 'PR Throughput',
      value: metrics.prThroughput,
      unit: 'count',
      target: 10,
      fill: '#F59E0B',
      trend: 'up'
    }
  ];

  const renderChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    };

    switch (chartType) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
          </AreaChart>
        );
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }} />
          </LineChart>
        );
      default:
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Bar key={`bar-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        );
    }
  };

  return (
    <div className="card shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
            <span className="text-white text-lg">📊</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Metrics Overview
          </h2>
        </div>
        <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          {['bar', 'line', 'area'].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                chartType === type
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        {renderChart()}
      </ResponsiveContainer>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
        {chartData.map((item) => (
          <div key={item.name} className="text-xs">
            <div className="font-medium text-gray-900 dark:text-gray-100">{item.name}</div>
            <div className="text-gray-500 dark:text-gray-400">Target: {item.target} {item.unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-900 dark:text-gray-100 mb-2">{data.name}</p>
        <div className="space-y-1">
          <p className="text-sm">
            <span className="font-medium text-gray-700 dark:text-gray-300">Current:</span>
            <span className="ml-2 text-blue-600 dark:text-blue-400 font-bold">{data.value.toFixed(2)} {data.unit}</span>
          </p>
          <p className="text-sm">
            <span className="font-medium text-gray-700 dark:text-gray-300">Target:</span>
            <span className="ml-2 text-gray-600 dark:text-gray-400">{data.target} {data.unit}</span>
          </p>
          <p className="text-sm">
            <span className="font-medium text-gray-700 dark:text-gray-300">Status:</span>
            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
              data.value <= data.target ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200' : 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200'
            }`}>
              {data.value <= data.target ? 'On Track' : 'Needs Attention'}
            </span>
          </p>
        </div>
      </div>
    );
  }
  return null;
}

export default MetricsChart;
