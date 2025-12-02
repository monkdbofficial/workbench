'use client';

import dynamic from 'next/dynamic';
import { mockDatabases } from '../lib/mockDatabase';

const PerformanceChart = dynamic(() => import('./charts/PerformanceChart'), { ssr: false });
const CollectionDistribution = dynamic(() => import('./charts/CollectionDistribution'), { ssr: false });
const QueryPerformanceChart = dynamic(() => import('./charts/QueryPerformanceChart'), { ssr: false });

export default function Dashboard() {
  const totalDocs = mockDatabases.reduce((sum, db) =>
    sum + db.collections.reduce((s, c) => s + c.documentCount, 0), 0
  );
  const totalCollections = mockDatabases.reduce((sum, db) => sum + db.collections.length, 0);
  const stats = [
    { label: 'Total Databases', value: mockDatabases.length.toString(), change: 'Active', trend: 'up' },
    { label: 'Total Collections', value: totalCollections.toString(), change: '+2 this week', trend: 'up' },
    { label: 'Total Documents', value: totalDocs.toLocaleString(), change: '+12 today', trend: 'up' },
    { label: 'Storage Used', value: '15.1 MB', change: '+0.8 MB', trend: 'up' },
  ];

  const recentQueries = [
    { query: 'db.users.find({})', time: '2 min ago', duration: '142ms', status: 'success' },
    { query: 'db.orders.aggregate([...])', time: '5 min ago', duration: '324ms', status: 'success' },
    { query: 'db.products.countDocuments()', time: '10 min ago', duration: '89ms', status: 'success' },
    { query: 'db.users.updateMany(...)', time: '15 min ago', duration: '567ms', status: 'error' },
  ];

  const connections = [
    { name: 'Production', status: 'active', uptime: '99.9%', load: '45%' },
    { name: 'Development', status: 'active', uptime: '100%', load: '12%' },
    { name: 'Staging', status: 'inactive', uptime: '0%', load: '0%' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Overview of your MonkDB workbench
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800"
          >
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
              {stat.value}
            </p>
            <p className="mt-2 flex items-center text-sm text-green-600 dark:text-green-400">
              <span className="mr-1">↑</span>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Queries
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentQueries.map((query, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between border-b border-gray-100 pb-4 last:border-0 dark:border-gray-700"
                >
                  <div className="flex-1">
                    <code className="text-xs text-gray-900 dark:text-gray-100">
                      {query.query}
                    </code>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {query.time} • {query.duration}
                    </p>
                  </div>
                  <span
                    className={`ml-4 inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                      query.status === 'success'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}
                  >
                    {query.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connection Status */}
        <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Connection Status
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {connections.map((conn, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-3 w-3 rounded-full ${
                        conn.status === 'active'
                          ? 'bg-green-500'
                          : 'bg-gray-400'
                      }`}
                    ></div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {conn.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Uptime: {conn.uptime}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {conn.load}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Load
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Performance Metrics - Annual Overview
          </h3>
          <PerformanceChart />
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Collection Distribution
          </h3>
          <CollectionDistribution />
        </div>
      </div>

      {/* Query Performance */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Query Performance - Last 24 Hours
        </h3>
        <QueryPerformanceChart />
      </div>
    </div>
  );
}
