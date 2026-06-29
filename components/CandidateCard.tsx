'use client';

interface CandidateCardProps {
  cid: string;
  name: string;
  selected: boolean;
  onSelect: (cid: string | null) => void;
  isWhiteTicket?: boolean;
}

export default function CandidateCard({
  cid,
  name,
  selected,
  onSelect,
  isWhiteTicket = false,
}: CandidateCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(isWhiteTicket ? null : cid)}
      className={`w-full p-6 rounded-xl border-2 text-left transition-all cursor-pointer ${
        selected
          ? 'border-blue-500 bg-blue-50 shadow-md'
          : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            selected ? 'border-blue-500' : 'border-gray-300'
          }`}
        >
          {selected && <div className="w-3 h-3 rounded-full bg-blue-500" />}
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-900">
            {isWhiteTicket ? 'White Ticket (Blank Vote)' : name}
          </p>
          {isWhiteTicket && (
            <p className="text-sm text-gray-500">Cast a blank vote</p>
          )}
        </div>
      </div>
    </button>
  );
}
