'use client';

import { useRouter } from 'next/navigation';

export function DatePicker({ date }: { date: string }) {
  const router = useRouter();

  return (
    <input
      type="date"
      value={date}
      onChange={(e) => {
        if (e.target.value) {
          router.push(`/dashboard?date=${e.target.value}`);
        }
      }}
      className="rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}
