'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import VoteForm from '@/components/VoteForm';
import { apiFetch } from '@/lib/api';

interface Candidate {
  CID: string;
  NAME: string;
}

function VotePage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [alreadyVoted, setAlreadyVoted] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const payload = JSON.parse(atob(token.split('.')[1]));
        const sid = payload.sid;

        const statusData = await apiFetch<{ has_voted: boolean }>(`/api/vote/status/${sid}`);
        if (statusData.has_voted) {
          setAlreadyVoted(true);
          return;
        }

        const data = await apiFetch<{ candidates: Candidate[] }>('/api/candidates');
        setCandidates(data.candidates);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (alreadyVoted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-4 p-8">
          <h1 className="text-2xl font-bold text-gray-900">Already Voted</h1>
          <p className="text-gray-600">You have already cast your vote.</p>
          <Link href="/" className="inline-block text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Cast Your Vote</h1>
          <p className="mt-1 text-gray-500 text-sm">Select one candidate or cast a white ticket</p>
        </div>

        {error ? (
          <p className="text-red-600 text-center">{error}</p>
        ) : (
          <VoteForm candidates={candidates} />
        )}
      </div>
    </div>
  );
}

export default function VotePageWrapper() {
  return (
    <ProtectedRoute requiredRole="student">
      <VotePage />
    </ProtectedRoute>
  );
}
