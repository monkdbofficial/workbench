'use client';

import { useState } from 'react';
import { mockDatabases } from '../lib/mockDatabase';

interface Connection {
  id: string;
  name: string;
  host: string;
  port: number;
  database: string;
  status: 'connected' | 'disconnected' | 'error';
  collections: number;
  documents: number;
  size: string;
  uptime: string;
}

export default function ConnectionManager() {
  const [connections, setConnections] = useState<Connection[]>([
    {
      id: '1',
      name: 'Production Database',
      host: 'prod.monkdb.com',
      port: 27017,
      database: mockDatabases[0].name,
      status: 'connected',
      collections: mockDatabases[0].collections.length,
      documents: mockDatabases[0].collections.reduce((sum, c) => sum + c.documentCount, 0),
      size: '14.3 MB',
      uptime: '45d 12h 30m',
    },
    {
      id: '2',
      name: 'Development Database',
      host: 'dev.monkdb.com',
      port: 27017,
      database: mockDatabases[1]?.name || 'development',
      status: 'connected',
      collections: mockDatabases[1]?.collections.length || 0,
      documents: mockDatabases[1]?.collections.reduce((sum, c) => sum + c.documentCount, 0) || 0,
      size: '0.8 MB',
      uptime: '12d 6h 15m',
    },
    {
      id: '3',
      name: 'Staging Database',
      host: 'staging.monkdb.com',
      port: 27017,
      database: 'staging',
      status: 'disconnected',
      collections: 0,
      documents: 0,
      size: '0 KB',
      uptime: '-',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingConnection, setEditingConnection] = useState<Connection | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    host: '',
    port: 27017,
    database: '',
  });

  const handleConnect = (connectionId: string) => {
    setConnections((prevConnections) =>
      prevConnections.map((conn) => {
        if (conn.id === connectionId) {
          const newStatus = conn.status === 'connected' ? 'disconnected' : 'connected';

          // When connecting, populate with mock data
          if (newStatus === 'connected') {
            const randomDb = mockDatabases[Math.floor(Math.random() * mockDatabases.length)];
            return {
              ...conn,
              status: newStatus,
              collections: randomDb.collections.length,
              documents: randomDb.collections.reduce((sum, c) => sum + c.documentCount, 0),
              size: `${(Math.random() * 100 + 1).toFixed(1)} MB`,
              uptime: '0d 0h 0m',
            };
          }

          // When disconnecting, reset data
          return {
            ...conn,
            status: newStatus,
            collections: 0,
            documents: 0,
            size: '0 KB',
            uptime: '-',
          };
        }
        return conn;
      })
    );
  };

  const handleEdit = (connectionId: string) => {
    const connection = connections.find((conn) => conn.id === connectionId);
    if (connection) {
      setEditingConnection(connection);
      setFormData({
        name: connection.name,
        host: connection.host,
        port: connection.port,
        database: connection.database,
      });
      setShowEditModal(true);
    }
  };

  const handleDelete = (connectionId: string) => {
    if (confirm('Are you sure you want to delete this connection?')) {
      setConnections((prevConnections) =>
        prevConnections.filter((conn) => conn.id !== connectionId)
      );
    }
  };

  const handleAddConnection = (e: React.FormEvent) => {
    e.preventDefault();
    const newConnection: Connection = {
      id: Date.now().toString(),
      name: formData.name,
      host: formData.host,
      port: formData.port,
      database: formData.database,
      status: 'disconnected',
      collections: 0,
      documents: 0,
      size: '0 KB',
      uptime: '-',
    };
    setConnections([...connections, newConnection]);
    setShowAddModal(false);
    setFormData({ name: '', host: '', port: 27017, database: '' });
  };

  const handleUpdateConnection = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingConnection) {
      setConnections((prevConnections) =>
        prevConnections.map((conn) =>
          conn.id === editingConnection.id
            ? {
                ...conn,
                name: formData.name,
                host: formData.host,
                port: formData.port,
                database: formData.database,
              }
            : conn
        )
      );
      setShowEditModal(false);
      setEditingConnection(null);
      setFormData({ name: '', host: '', port: 27017, database: '' });
    }
  };

  const resetForm = () => {
    setFormData({ name: '', host: '', port: 27017, database: '' });
    setShowAddModal(false);
    setShowEditModal(false);
    setEditingConnection(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Database Connections
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your MonkDB database connections
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          + Add Connection
        </button>
      </div>

      {/* Connections Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {connections.map((connection) => (
          <div
            key={connection.id}
            className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {connection.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {connection.database}
                </p>
              </div>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  connection.status === 'connected'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : connection.status === 'error'
                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                }`}
              >
                {connection.status}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Host:</span>
                <span className="font-mono text-xs text-gray-900 dark:text-white">
                  {connection.host}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Port:</span>
                <span className="font-mono text-gray-900 dark:text-white">
                  {connection.port}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Collections:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {connection.collections}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Documents:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {connection.documents.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Size:</span>
                <span className="font-mono text-gray-900 dark:text-white">
                  {connection.size}
                </span>
              </div>
              {connection.status === 'connected' && (
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Uptime:</span>
                  <span className="text-gray-900 dark:text-white">
                    {connection.uptime}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleConnect(connection.id)}
                className={`flex-1 rounded px-3 py-2 text-sm font-medium ${
                  connection.status === 'connected'
                    ? 'bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30'
                    : 'bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400 dark:hover:bg-green-900/30'
                }`}
              >
                {connection.status === 'connected' ? 'Disconnect' : 'Connect'}
              </button>
              <button
                onClick={() => handleEdit(connection.id)}
                className="rounded bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(connection.id)}
                className="rounded bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                title="Delete connection"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Connection Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-gray-800">
            <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
              Add New Connection
            </h3>
            <form onSubmit={handleAddConnection} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Connection Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="My Database"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Host
                </label>
                <input
                  type="text"
                  required
                  value={formData.host}
                  onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="localhost"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Port
                </label>
                <input
                  type="number"
                  required
                  value={formData.port}
                  onChange={(e) => setFormData({ ...formData, port: parseInt(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="27017"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Database Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.database}
                  onChange={(e) => setFormData({ ...formData, database: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="mydb"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Add Connection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Connection Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-gray-800">
            <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
              Edit Connection
            </h3>
            <form onSubmit={handleUpdateConnection} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Connection Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="My Database"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Host
                </label>
                <input
                  type="text"
                  required
                  value={formData.host}
                  onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="localhost"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Port
                </label>
                <input
                  type="number"
                  required
                  value={formData.port}
                  onChange={(e) => setFormData({ ...formData, port: parseInt(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="27017"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Database Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.database}
                  onChange={(e) => setFormData({ ...formData, database: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="mydb"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Update Connection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
