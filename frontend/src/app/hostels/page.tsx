'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

type Hostel = {
  id: string;
  name: string;
  address: string;
  city: string;
  area: string;
  safetyScore: string | null;
  isVerified: boolean;
  rooms?: { pricePerMonth: number }[];
};

function SafetyBadge({ score }: { score: string | null }) {
  if (!score) return null;
  const colors: Record<string, string> = {
    SAFE: 'bg-green-100 text-green-800',
    MODERATE: 'bg-yellow-100 text-yellow-800',
    RISKY: 'bg-red-100 text-red-800',
  };
  const labels: Record<string, string> = {
    SAFE: '🟢 Safe',
    MODERATE: '🟡 Moderate',
    RISKY: '🔴 Risky',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[score] || 'bg-slate-100'}`}>
      {labels[score] || score}
    </span>
  );
}

export default function HostelsPage() {
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [roomType, setRoomType] = useState('');

  useEffect(() => {
    const params: Record<string, string> = {};
    if (city) params.city = city;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (roomType) params.roomType = roomType;
    api.hostels
      .list(params)
      .then((data) => setHostels(data as Hostel[]))
      .catch(() => setHostels([]))
      .finally(() => setLoading(false));
  }, [city, minPrice, maxPrice, roomType]);

  const minRoomPrice = (h: Hostel) =>
    h.rooms?.length ? Math.min(...h.rooms.map((r) => r.pricePerMonth)) : null;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-24 py-12">
      <h1 className="uppercase text-3xl md:text-4xl font-normal mb-4">Hostels</h1>
      <p className="text-base text-slate-600 mb-8 max-w-xl">
        Verified and inspected hostel listings. Filter by city, budget, and room type.
      </p>

      {/* Filters - Template style */}
      <div className="bg-white p-4 md:p-6 rounded-lg shadow border border-slate-100 mb-10 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="City (e.g. Islamabad)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-slate-200 rounded px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <input
          type="number"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="border border-slate-200 rounded px-4 py-2 w-28 focus:ring-2 focus:ring-primary-500"
        />
        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border border-slate-200 rounded px-4 py-2 w-28 focus:ring-2 focus:ring-primary-500"
        />
        <select
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          className="border border-slate-200 rounded px-4 py-2 focus:ring-2 focus:ring-primary-500"
        >
          <option value="">All room types</option>
          <option value="SHARED">Shared</option>
          <option value="PRIVATE">Private</option>
          <option value="EXECUTIVE">Executive</option>
        </select>
      </div>

      {loading ? (
        <p className="text-slate-600">Loading hostels...</p>
      ) : hostels.length === 0 ? (
        <p className="text-slate-600">No hostels found. Try different filters.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hostels.map((h) => (
            <Link
              key={h.id}
              href={`/hostels/${h.id}`}
              className="block bg-white rounded-lg shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-40 bg-slate-200 flex items-center justify-center text-slate-400">
                Hostel
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <h2 className="font-bold text-lg">{h.name}</h2>
                  {h.isVerified && (
                    <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded text-xs font-medium">
                      Verified
                    </span>
                  )}
                  <SafetyBadge score={h.safetyScore} />
                </div>
                <p className="text-slate-600 text-sm">
                  {h.area}, {h.city}
                </p>
                <p className="text-slate-500 text-sm truncate">{h.address}</p>
                {minRoomPrice(h) && (
                  <p className="text-primary-500 font-bold mt-3">
                    From PKR {minRoomPrice(h)?.toLocaleString()}/month
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
