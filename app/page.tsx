'use client';

import { useState } from 'react';

export default function Home() {
  const [diaryText, setDiaryText] = useState('');
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const analyzeEntry = async () => {
    if (!diaryText.trim()) {
      setError('Please enter some diary text');
      return;
    }

    setLoading(true);
    setError('');
    setInsights('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ diaryText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze diary entry');
      }

      setInsights(data.insights);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Diary Insights
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Upload your diary entry and get AI-powered insights from Claude
          </p>

          <div className="space-y-6">
            <div>
              <label htmlFor="diary" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Diary Entry
              </label>
              <textarea
                id="diary"
                value={diaryText}
                onChange={(e) => setDiaryText(e.target.value)}
                className="w-full h-64 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                placeholder="Paste your diary entry here..."
              />
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              onClick={analyzeEntry}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Analyze Entry'}
            </button>

            {insights && (
              <div className="mt-8">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
                  Insights
                </h2>
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-6 border border-indigo-100 dark:border-gray-600">
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
                      {insights}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>Powered by Claude AI</p>
        </footer>
      </main>
    </div>
  );
}
