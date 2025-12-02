'use client';

import { useState } from 'react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export default function APIPlayground() {
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [endpoint, setEndpoint] = useState('/api/v1/collections/users');
  const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json",\n  "Authorization": "Bearer <token>"\n}');
  const [body, setBody] = useState('{\n  "query": { "age": { "$gt": 25 } },\n  "limit": 10\n}');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [responseTime, setResponseTime] = useState(0);
  const [statusCode, setStatusCode] = useState(0);

  const endpoints = [
    { path: '/api/v1/collections/users', method: 'GET', desc: 'Get all users' },
    { path: '/api/v1/collections/users/:id', method: 'GET', desc: 'Get user by ID' },
    { path: '/api/v1/collections/users', method: 'POST', desc: 'Create user' },
    { path: '/api/v1/query', method: 'POST', desc: 'Execute query' },
    { path: '/api/v1/vector/search', method: 'POST', desc: 'Vector similarity search' },
    { path: '/api/v1/timeseries/query', method: 'POST', desc: 'Time series query' },
    { path: '/api/v1/geospatial/nearby', method: 'POST', desc: 'Find nearby locations' },
  ];

  const handleSend = () => {
    setIsLoading(true);
    const startTime = performance.now();

    // Simulate API call
    setTimeout(() => {
      const mockResponse = {
        success: true,
        data: [
          {
            _id: '507f1f77bcf86cd799439011',
            name: 'John Doe',
            email: 'john@example.com',
            age: 30,
            status: 'active',
          },
          {
            _id: '507f1f77bcf86cd799439012',
            name: 'Jane Smith',
            email: 'jane@example.com',
            age: 28,
            status: 'active',
          },
        ],
        meta: {
          total: 150,
          page: 1,
          limit: 10,
        },
      };

      const endTime = performance.now();
      setResponseTime(Math.round(endTime - startTime));
      setStatusCode(200);
      setResponse(JSON.stringify(mockResponse, null, 2));
      setIsLoading(false);
    }, 500 + Math.random() * 500);
  };

  const generateCurlCommand = () => {
    const headersObj = JSON.parse(headers);
    const headerFlags = Object.entries(headersObj)
      .map(([key, value]) => `-H "${key}: ${value}"`)
      .join(' ');

    if (method === 'GET') {
      return `curl -X ${method} ${headerFlags} "https://api.monkdb.com${endpoint}"`;
    } else {
      return `curl -X ${method} ${headerFlags} \\\n  -d '${body.replace(/\n/g, '')}' \\\n  "https://api.monkdb.com${endpoint}"`;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          API Playground
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Test and explore API endpoints with real-time responses
        </p>
      </div>

      {/* Quick Endpoints */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
          Quick Endpoints
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {endpoints.map((ep, idx) => (
            <button
              key={idx}
              onClick={() => {
                setEndpoint(ep.path);
                setMethod(ep.method as HttpMethod);
              }}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3 text-left hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-blue-600 dark:hover:bg-blue-900/20"
            >
              <div className="flex-1">
                <p className="text-xs font-mono text-gray-600 dark:text-gray-400">{ep.path}</p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">{ep.desc}</p>
              </div>
              <span
                className={`ml-2 rounded px-2 py-1 text-xs font-semibold ${
                  ep.method === 'GET'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    : ep.method === 'POST'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                }`}
              >
                {ep.method}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Request Builder */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Request */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Request</h3>

          {/* Method & Endpoint */}
          <div className="flex gap-2">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as HttpMethod)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-semibold dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
              <option value="PATCH">PATCH</option>
            </select>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              placeholder="/api/v1/..."
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {isLoading ? '⟳ Sending...' : 'Send'}
            </button>
          </div>

          {/* Headers */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Headers
            </label>
            <textarea
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              className="h-32 w-full rounded-lg border border-gray-300 p-4 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Body */}
          {method !== 'GET' && method !== 'DELETE' && (
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Request Body
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="h-48 w-full rounded-lg border border-gray-300 p-4 font-mono text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              />
            </div>
          )}

          {/* cURL Command */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              cURL Command
            </label>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
              <pre className="overflow-x-auto text-xs text-gray-800 dark:text-gray-200">
                {generateCurlCommand()}
              </pre>
            </div>
          </div>
        </div>

        {/* Response */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Response</h3>
            {statusCode > 0 && (
              <div className="flex items-center gap-3 text-sm">
                <span
                  className={`rounded-full px-3 py-1 font-semibold ${
                    statusCode === 200
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}
                >
                  {statusCode}
                </span>
                <span className="text-gray-500 dark:text-gray-400">{responseTime}ms</span>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
            <div className="border-b border-gray-200 px-4 py-2 dark:border-gray-700">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Response Body
              </span>
            </div>
            <div className="p-4">
              {response ? (
                <pre className="overflow-x-auto text-xs text-gray-900 dark:text-gray-100">
                  {response}
                </pre>
              ) : (
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Send a request to see the response
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
