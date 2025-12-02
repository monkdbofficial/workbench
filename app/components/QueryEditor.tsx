'use client';

import { useState, useEffect } from 'react';
import { executeQuery, mockDatabases } from '../lib/mockDatabase';
import { useToast } from './ToastContext';

export default function QueryEditor() {
  const [query, setQuery] = useState('db.users.find({ age: { $gt: 25 } })');
  const [selectedDb, setSelectedDb] = useState('production');
  const [selectedCollection, setSelectedCollection] = useState('users');
  const [results, setResults] = useState<any[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionStats, setExecutionStats] = useState({
    executionTime: 0,
    scannedDocs: 0,
    returnedDocs: 0,
    indexUsed: null as string | null,
  });
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  const databases = mockDatabases;

  const handleExecute = () => {
    setIsExecuting(true);
    setError(null);

    // Simulate network delay
    setTimeout(() => {
      const result = executeQuery(query, selectedDb, selectedCollection);

      if (result.error) {
        setError(result.error);
        setResults([]);
        toast.error('Query Failed', result.error);
      } else {
        setResults(result.results);
        setExecutionStats({
          executionTime: result.executionTime,
          scannedDocs: result.scannedDocs,
          returnedDocs: result.returnedDocs,
          indexUsed: result.indexUsed,
        });
        toast.success(
          'Query Executed Successfully',
          `Found ${result.returnedDocs} documents in ${result.executionTime}ms`
        );
      }

      setIsExecuting(false);
    }, 300 + Math.random() * 500);
  };

  const savedQueries = [
    `db.${selectedCollection}.find({})`,
    `db.${selectedCollection}.find({ age: { $gt: 25 } })`,
    `db.${selectedCollection}.find({ status: "active" }).limit(10)`,
    `db.${selectedCollection}.find({}).sort({ createdAt: -1 })`,
    `db.${selectedCollection}.countDocuments()`,
  ];

  return (
    <div className="flex h-full flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Query Editor
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Write and execute MonkDB queries
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedDb}
            onChange={(e) => setSelectedDb(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {databases.map((db) => (
              <option key={db.name} value={db.name}>
                {db.name}
              </option>
            ))}
          </select>
          <select
            value={selectedCollection}
            onChange={(e) => setSelectedCollection(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {databases
              .find((db) => db.name === selectedDb)
              ?.collections.map((coll) => (
                <option key={coll.name} value={coll.name}>
                  {coll.name}
                </option>
              ))}
          </select>
          <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
            💾 Save Query
          </button>
          <button
            onClick={handleExecute}
            disabled={isExecuting}
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50 dark:bg-green-500 dark:hover:bg-green-600"
          >
            {isExecuting ? '⟳ Executing...' : '▶ Execute'}
          </button>
        </div>
      </div>

      {/* Editor Panel */}
      <div className="flex flex-1 gap-4">
        {/* Saved Queries Sidebar */}
        <div className="w-48 space-y-2">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Saved Queries
          </h3>
          <div className="space-y-1">
            {savedQueries.map((sq, idx) => (
              <button
                key={idx}
                onClick={() => setQuery(sq)}
                className="w-full truncate rounded bg-gray-100 px-3 py-2 text-left text-xs hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
              >
                <code className="text-gray-900 dark:text-gray-100">{sq}</code>
              </button>
            ))}
          </div>
        </div>

        {/* Main Editor */}
        <div className="flex flex-1 flex-col gap-4">
          {/* Query Input */}
          <div className="flex-1 rounded-lg border border-gray-300 bg-gray-50 dark:border-gray-600 dark:bg-gray-900">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-full w-full resize-none rounded-lg bg-transparent p-4 font-mono text-sm text-gray-900 focus:outline-none dark:text-gray-100"
              placeholder="Enter your MonkDB query here..."
            />
          </div>

          {/* Results Panel */}
          <div className="flex-1 rounded-lg border border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800">
            <div className="border-b border-gray-300 px-4 py-2 dark:border-gray-600">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Results {results.length > 0 && `(${results.length} documents)`}
              </h3>
            </div>
            <div className="h-96 overflow-auto p-4">
              {error ? (
                <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                  <p className="text-sm font-semibold text-red-800 dark:text-red-400">Error:</p>
                  <p className="mt-1 text-sm text-red-700 dark:text-red-300">{error}</p>
                </div>
              ) : results.length > 0 ? (
                <pre className="text-xs text-gray-900 dark:text-gray-100">
                  {JSON.stringify(results, null, 2)}
                </pre>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Execute a query to see results here
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Query Stats */}
      <div className="flex gap-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">Execution Time</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {executionStats.executionTime > 0 ? `${executionStats.executionTime}ms` : '-'}
          </p>
        </div>
        <div className="flex-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">Documents Scanned</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {executionStats.scannedDocs > 0 ? executionStats.scannedDocs.toLocaleString() : '-'}
          </p>
        </div>
        <div className="flex-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">Documents Returned</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {executionStats.returnedDocs > 0 ? executionStats.returnedDocs.toLocaleString() : '-'}
          </p>
        </div>
        <div className="flex-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">Index Used</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {executionStats.indexUsed || 'COLLSCAN'}
          </p>
        </div>
      </div>
    </div>
  );
}
