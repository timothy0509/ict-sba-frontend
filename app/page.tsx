import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Students&apos; Association Election
          </h1>
          <p className="mt-2 text-gray-600">Online Voting System</p>
        </div>

        <div className="space-y-4">
          <Link
            href="/student"
            className="block w-full py-4 bg-blue-600 text-white text-center rounded-xl font-medium text-lg hover:bg-blue-700 transition-colors"
          >
            Student Vote
          </Link>
          <Link
            href="/committee"
            className="block w-full py-4 bg-gray-800 text-white text-center rounded-xl font-medium text-lg hover:bg-gray-900 transition-colors"
          >
            Committee Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
