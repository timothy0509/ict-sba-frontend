'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import ResultsChart from '@/components/ResultsChart';
import AnalyticsPanel from '@/components/AnalyticsPanel';
import { apiFetch } from '@/lib/api';
import { removeToken } from '@/lib/auth';
import { useRouter } from 'next/navigation';

interface ResultData {
  candidate_name: string;
  vote_count: number;
}

function Dashboard() {
  const [results, setResults] = useState<ResultData[]>([]);
  const [tab, setTab] = useState<'results' | 'analytics'>('results');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    apiFetch<{ results: ResultData[] }>('/api/results')
      .then((data) => setResults(data.results))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    removeToken();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Election Dashboard</h1>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
              Home
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 hover:text-red-700 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setTab('results')}
            className={`px-5 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
              tab === 'results'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Results
          </button>
          <button
            onClick={() => setTab('analytics')}
            className={`px-5 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
              tab === 'analytics'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Analytics
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : tab === 'results' ? (
          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-900">Election Results</h2>
            <ResultsChart results={results} />
            <div className="mt-6 bg-white border border-gray-200 rounded-xl divide-y divide-gray-100">
              {results.map((r) => (
                <div key={r.candidate_name} className="flex justify-between px-6 py-4">
                  <span className="font-medium text-gray-900">{r.candidate_name}</span>
                  <span className="text-gray-600">{r.vote_count} votes</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-900">Analytics</h2>
            <AnalyticsPanel />
          </div>
        )}
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute requiredRole="committee">
      <Dashboard />
    </ProtectedRoute>
  );
}
