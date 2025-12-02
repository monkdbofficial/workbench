'use client';

import dynamic from 'next/dynamic';

const SystemMetricsChart = dynamic(() => import('./charts/SystemMetricsChart'), { ssr: false });

export default function Monitoring() {
  const systemMetrics = [
    { label: 'CPU Usage', value: '45%', status: 'good' },
    { label: 'Memory Usage', value: '62%', status: 'warning' },
    { label: 'Disk I/O', value: '23%', status: 'good' },
    { label: 'Network', value: '87%', status: 'warning' },
  ];

  const alerts = [
    { type: 'warning', message: 'High memory usage detected on Production DB', time: '5 min ago' },
    { type: 'info', message: 'Backup completed successfully', time: '1 hour ago' },
    { type: 'error', message: 'Failed query on Development DB', time: '2 hours ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Monitoring
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Real-time system and database monitoring
        </p>
      </div>

      {/* System Metrics */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {systemMetrics.map((metric, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800"
          >
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {metric.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
              {metric.value}
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className={`h-full ${
                  metric.status === 'good'
                    ? 'bg-green-500'
                    : metric.status === 'warning'
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: metric.value }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Metrics Chart */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Real-Time System Metrics
        </h3>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          Live monitoring of system resources (updates every 2 seconds)
        </p>
        <SystemMetricsChart />
      </div>

      {/* Alerts */}
      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Alerts
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {alerts.map((alert, index) => (
            <div key={index} className="flex items-start gap-4 p-6">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  alert.type === 'error'
                    ? 'bg-red-100 dark:bg-red-900'
                    : alert.type === 'warning'
                    ? 'bg-yellow-100 dark:bg-yellow-900'
                    : 'bg-blue-100 dark:bg-blue-900'
                }`}
              >
                {alert.type === 'error' ? '⚠️' : alert.type === 'warning' ? '⚡' : 'ℹ️'}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">
                  {alert.message}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {alert.time}
                </p>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
