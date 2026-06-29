'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CandidateCard from './CandidateCard';
import { apiFetch } from '@/lib/api';

interface Candidate {
  CID: string;
  NAME: string;
}

interface VoteFormProps {
  candidates: Candidate[];
}

const WHITE_TICKET = '__WHITE__';

export default function VoteForm({ candidates }: VoteFormProps) {
  const [selected, setSelected] = useState<string>(WHITE_TICKET);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const cid = selected === WHITE_TICKET ? null : selected;
      await apiFetch('/api/vote', {
        method: 'POST',
        body: JSON.stringify({ cid }),
      });
      router.push('/student/vote/success');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to cast vote');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        {candidates.map((c) => (
          <CandidateCard
            key={c.CID}
            cid={c.CID}
            name={c.NAME}
            selected={selected === c.CID}
            onSelect={(cid) => setSelected(cid!)}
          />
        ))}
        <CandidateCard
          cid={WHITE_TICKET}
          name="White Ticket"
          selected={selected === WHITE_TICKET}
          onSelect={() => setSelected(WHITE_TICKET)}
          isWhiteTicket
        />
      </div>

      {error && (
        <p className="text-red-600 text-sm text-center">{error}</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {loading ? 'Submitting...' : 'Submit Vote'}
      </button>
    </div>
  );
}
