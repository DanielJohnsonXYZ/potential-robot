'use client';

import { useState } from 'react';

export default function Home() {
  const [diaryText, setDiaryText] = useState('');
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError('');

    try {
      const text = await file.text();
      setDiaryText(text);
    } catch (err) {
      setError('Failed to read file');
      setFileName('');
    }
  };

  const analyzeEntry = async () => {
    if (!diaryText.trim()) {
      setError('Please enter diary text or upload a file');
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
            Upload your diary entries and get AI-powered insights from Claude
          </p>

          <div className="space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Upload Diary File
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:border-gray-600">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-8 h-8 mb-2 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                      {fileName ? (
                        <span className="font-semibold">{fileName}</span>
                      ) : (
                        <>
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      TXT, MD, or any text file
                    </p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept=".txt,.md,.doc,.docx,text/*"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">OR</span>
              </div>
            </div>

            {/* Text Input */}
            <div>
              <label htmlFor="diary" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Paste Your Diary Entries
              </label>
              <textarea
                id="diary"
                value={diaryText}
                onChange={(e) => setDiaryText(e.target.value)}
                className="w-full h-64 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                placeholder="Paste multiple diary entries here... Separate entries by date or blank lines."
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                For best results with multiple entries, separate them by date (e.g., "Jan 1, 2024")
              </p>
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
              {loading ? 'Analyzing...' : 'Analyze Entries'}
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
