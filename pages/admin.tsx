import { useState } from 'react';
import { RefreshCw, Download, Upload, Database } from 'lucide-react';

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const handleSync = async (action: 'sync' | 'import') => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const endpoint = action === 'sync' ? '/api/sync-to-sheets' : '/api/import-from-sheets';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to sync');
      }

      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-purple-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          </div>

          <p className="text-gray-600 mb-8">
            Manage your database and Google Sheets synchronization.
          </p>

          {/* Status Messages */}
          {message && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800">{message}</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Sync to Sheets */}
            <div className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Upload className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Sync to Google Sheets
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Push all wishes from your local database to Google Sheets. This will
                    replace all data in the sheet with current wishes.
                  </p>
                  <button
                    onClick={() => handleSync('sync')}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Syncing...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Sync Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Import from Sheets */}
            <div className="border border-gray-200 rounded-xl p-6 hover:border-green-300 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Download className="w-5 h-5 text-green-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Import from Google Sheets
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Pull wishes from Google Sheets to your local database. This will merge
                    new wishes without creating duplicates.
                  </p>
                  <button
                    onClick={() => handleSync('import')}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Importing...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Import Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> New wishes are automatically synced to Google Sheets when
              created. Use these manual sync options for backup or when you edit the Google
              Sheet directly.
            </p>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <a
              href="/"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
