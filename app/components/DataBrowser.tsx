'use client';

import { useState } from 'react';
import { mockDatabases, Document } from '../lib/mockDatabase';

export default function DataBrowser() {
  const [selectedDb, setSelectedDb] = useState('production');
  const [selectedCollection, setSelectedCollection] = useState('users');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDocs, setSelectedDocs] = useState<Set<string>>(new Set());

  const database = mockDatabases.find(db => db.name === selectedDb);
  const collections = database?.collections || [];
  const collection = collections.find(c => c.name === selectedCollection);

  // Filter and paginate data
  let allData = collection?.documents || [];

  if (searchQuery) {
    allData = allData.filter(doc =>
      JSON.stringify(doc).toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const totalPages = Math.ceil(allData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const displayData = allData.slice(startIndex, endIndex);

  const getDocumentKeys = () => {
    if (displayData.length === 0) return [];
    const allKeys = new Set<string>();
    displayData.forEach(doc => {
      Object.keys(doc).forEach(key => allKeys.add(key));
    });
    return Array.from(allKeys);
  };

  const keys = getDocumentKeys();

  const handleSelectDoc = (id: string) => {
    const newSelected = new Set(selectedDocs);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedDocs(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedDocs.size === displayData.length) {
      setSelectedDocs(new Set());
    } else {
      setSelectedDocs(new Set(displayData.map(doc => doc._id)));
    }
  };

  return (
    <div className="flex h-full gap-4">
      {/* Collections List */}
      <div className="w-64 space-y-2">
        <div className="mb-4">
          <select
            value={selectedDb}
            onChange={(e) => {
              setSelectedDb(e.target.value);
              setCurrentPage(1);
            }}
            className="mb-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {mockDatabases.map((db) => (
              <option key={db.name} value={db.name}>
                {db.name}
              </option>
            ))}
          </select>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Collections
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {collections.length} collections
          </p>
        </div>
        <div className="space-y-1">
          {collections.map((coll) => (
            <button
              key={coll.name}
              onClick={() => {
                setSelectedCollection(coll.name);
                setCurrentPage(1);
                setSelectedDocs(new Set());
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                selectedCollection === coll.name
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>📄</span>
                {coll.name}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {coll.documentCount}
              </span>
            </button>
          ))}
        </div>
        <button className="mt-4 w-full rounded-lg border border-dashed border-gray-300 py-2 text-sm text-gray-600 hover:border-gray-400 hover:text-gray-900 dark:border-gray-600 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-gray-200">
          + Create Collection
        </button>
        {collection && (
          <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs dark:border-gray-700 dark:bg-gray-800">
            <p className="font-semibold text-gray-700 dark:text-gray-300">Collection Info</p>
            <div className="mt-2 space-y-1 text-gray-600 dark:text-gray-400">
              <p>Size: {collection.size}</p>
              <p>Documents: {collection.documentCount}</p>
              <p>Indexes: {collection.indexes.length}</p>
            </div>
          </div>
        )}
      </div>

      {/* Data Table */}
      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {selectedCollection}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {allData.length} documents {searchQuery && `(filtered from ${collection?.documentCount})`}
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
            {selectedDocs.size > 0 && (
              <button className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50 dark:border-red-600 dark:bg-gray-800 dark:text-red-400 dark:hover:bg-red-900/20">
                🗑 Delete ({selectedDocs.size})
              </button>
            )}
            <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
              📤 Export
            </button>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
              + Add Document
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="max-h-[600px] overflow-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={selectedDocs.size === displayData.length && displayData.length > 0}
                      onChange={handleSelectAll}
                    />
                  </th>
                  {keys.slice(0, 6).map((key) => (
                    <th key={key} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {key}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
                {displayData.length === 0 ? (
                  <tr>
                    <td colSpan={keys.length + 2} className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400">
                      No documents found
                    </td>
                  </tr>
                ) : (
                  displayData.map((doc) => (
                    <tr key={doc._id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          className="rounded"
                          checked={selectedDocs.has(doc._id)}
                          onChange={() => handleSelectDoc(doc._id)}
                        />
                      </td>
                      {keys.slice(0, 6).map((key) => {
                        const value = doc[key];
                        const displayValue = typeof value === 'object'
                          ? JSON.stringify(value).substring(0, 30) + '...'
                          : String(value);

                        return (
                          <td key={key} className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                            {key === '_id' ? (
                              <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                                {displayValue.substring(0, 12)}...
                              </span>
                            ) : key === 'status' || key === 'role' ? (
                              <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                value === 'active' || value === 'admin'
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                              }`}>
                                {displayValue}
                              </span>
                            ) : (
                              <span className="max-w-xs truncate">{displayValue}</span>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-6 py-4 text-sm">
                        <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                          View
                        </button>
                        <button className="ml-4 text-orange-600 hover:text-orange-900 dark:text-orange-400 dark:hover:text-orange-300">
                          Edit
                        </button>
                        <button className="ml-4 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
            <span className="font-medium">{Math.min(endIndex, allData.length)}</span> of{' '}
            <span className="font-medium">{allData.length}</span> documents
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`rounded px-3 py-1 text-sm ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white'
                      : 'border border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
