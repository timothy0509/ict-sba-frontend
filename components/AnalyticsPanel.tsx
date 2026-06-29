'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';

interface Summary {
  total_students: number;
  total_voters: number;
  white_tickets: number;
  turnout_pct: number;
}

interface FormBreakdown {
  [form: string]: { candidate: string; votes: number }[];
}

interface NonVoter {
  class: string;
  non_voter_count: number;
}

export default function AnalyticsPanel() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [byForm, setByForm] = useState<FormBreakdown>({});
  const [nonVoters, setNonVoters] = useState<NonVoter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, f, n] = await Promise.all([
          apiFetch<Summary>('/api/analytics/summary'),
          apiFetch<{ by_form: FormBreakdown }>('/api/analytics/form'),
          apiFetch<{ non_voters_by_class: NonVoter[] }>('/api/analytics/class'),
        ]);
        setSummary(s);
        setByForm(f.by_form);
        setNonVoters(n.non_voters_by_class);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="text-gray-500">Loading analytics...</p>;

  return (
    <div className="space-y-8">
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Total Students" value={summary.total_students} />
          <StatCard label="Voted" value={summary.total_voters} />
          <StatCard label="White Tickets" value={summary.white_tickets} />
          <StatCard label="Turnout" value={`${summary.turnout_pct}%`} />
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-900">Votes by Form</h3>
        {Object.keys(byForm).length === 0 ? (
          <p className="text-gray-500">No data.</p>
        ) : (
          <div className="space-y-4">
            {Object.entries(byForm).map(([form, items]) => (
              <div key={form} className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium text-gray-700 mb-2">Form {form}</p>
                <div className="space-y-1">
                  {items.map((item) => (
                    <div key={item.candidate} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.candidate}</span>
                      <span className="font-medium text-gray-900">{item.votes}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-900">Non-Voters by Class</h3>
        {nonVoters.length === 0 ? (
          <p className="text-gray-500">Everyone voted!</p>
        ) : (
          <div className="bg-gray-50 rounded-lg divide-y divide-gray-200">
            {nonVoters.map((nv) => (
              <div key={nv.class} className="flex justify-between px-4 py-3">
                <span className="text-gray-600">Class {nv.class}</span>
                <span className="font-medium text-red-600">{nv.non_voter_count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}
