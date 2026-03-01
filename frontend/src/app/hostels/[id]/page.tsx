'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

type Hostel = {
  id: string;
  name: string;
  address: string;
  city: string;
  area: string;
  description?: string;
  contactWhatsApp?: string;
  safetyScore: string | null;
  isVerified: boolean;
  rooms: { id: string; roomType: string; pricePerMonth: number; isAvailable: boolean }[];
  safety?: {
    cctv: boolean;
    biometric: boolean;
    femaleOnlyFloors: boolean;
    securityGuard: boolean;
    emergencyContact: boolean;
  };
  reviews?: { rating: number; comment?: string; user?: { fullName: string } }[];
  averageRating?: number;
};

function SafetyBadge({ score }: { score: string | null }) {
  if (!score) return null;
  const colors: Record<string, string> = {
    SAFE: 'bg-green-500 text-white',
    MODERATE: 'bg-yellow-500 text-white',
    RISKY: 'bg-red-500 text-white',
  };
  const labels: Record<string, string> = {
    SAFE: '🟢 Safe',
    MODERATE: '🟡 Moderate',
    RISKY: '🔴 Risky',
  };
  return (
    <span className={`px-3 py-1 rounded font-medium ${colors[score] || 'bg-slate-500'}`}>
      {labels[score] || score}
    </span>
  );
}

export default function HostelDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [hostel, setHostel] = useState<Hostel | null>(null);

  useEffect(() => {
    api.hostels
      .get(id)
      .then((data) => setHostel(data as Hostel))
      .catch(() => setHostel(null));
  }, [id]);

  if (!hostel) return <div className="max-w-4xl mx-auto p-8">Loading...</div>;

  const whatsappUrl = hostel.contactWhatsApp
    ? `https://wa.me/${hostel.contactWhatsApp.replace(/\D/g, '')}`
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-24 py-12">
      <Link
        href="/hostels"
        className="text-primary-500 hover:text-primary-600 font-medium mb-6 inline-block uppercase"
      >
        ← Back to Hostels
      </Link>

      <div className="bg-white rounded-lg shadow-lg border border-slate-100 p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="uppercase text-2xl md:text-3xl font-bold">{hostel.name}</h1>
            <div className="flex gap-2 mt-2 flex-wrap">
              {hostel.isVerified && (
                <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded text-sm font-medium">
                  Verified
                </span>
              )}
              <SafetyBadge score={hostel.safetyScore} />
            </div>
            <p className="text-slate-600 mt-2">
              {hostel.area}, {hostel.city}
            </p>
            <p className="text-slate-500">{hostel.address}</p>
          </div>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-5 py-3 rounded uppercase font-medium hover:bg-green-600 shrink-0"
            >
              📞 WhatsApp Owner
            </a>
          )}
        </div>

        {hostel.description && (
          <p className="mt-6 text-slate-600">{hostel.description}</p>
        )}

        {hostel.safety && (
          <div className="mt-8 p-5 bg-slate-50 rounded-lg border border-slate-100">
            <h3 className="font-bold text-lg mb-3 uppercase">Safety Features</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>{hostel.safety.cctv ? '✅' : '❌'} CCTV</li>
              <li>{hostel.safety.biometric ? '✅' : '❌'} Biometric entry</li>
              <li>{hostel.safety.femaleOnlyFloors ? '✅' : '❌'} Female-only floors</li>
              <li>{hostel.safety.securityGuard ? '✅' : '❌'} Security guard</li>
              <li>{hostel.safety.emergencyContact ? '✅' : '❌'} Emergency contact</li>
            </ul>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-lg border border-slate-100 p-6 md:p-8 mb-8">
        <h2 className="font-bold text-lg mb-4 uppercase">Rooms</h2>
        {hostel.rooms.length === 0 ? (
          <p className="text-slate-600">No rooms listed.</p>
        ) : (
          <div className="grid gap-4">
            {hostel.rooms.map((r) => (
              <div
                key={r.id}
                className="flex justify-between items-center p-4 border border-slate-200 rounded"
              >
                <span className="uppercase font-medium">{r.roomType.toLowerCase()}</span>
                <span className="font-bold text-primary-500">
                  PKR {r.pricePerMonth.toLocaleString()}/month
                </span>
                <span
                  className={
                    r.isAvailable
                      ? 'text-green-600 text-sm font-medium'
                      : 'text-slate-400 text-sm'
                  }
                >
                  {r.isAvailable ? 'Available' : 'Booked'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {hostel.reviews && hostel.reviews.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg border border-slate-100 p-6 md:p-8">
          <h2 className="font-bold text-lg mb-4 uppercase">
            Reviews {hostel.averageRating && `(${hostel.averageRating}/5)`}
          </h2>
          <div className="space-y-4">
            {hostel.reviews.map((r, i) => (
              <div key={i} className="border-b border-slate-100 pb-4 last:border-0">
                <div className="flex gap-2">
                  <span className="font-medium">{r.user?.fullName}</span>
                  <span className="text-primary-500">⭐ {r.rating}/5</span>
                </div>
                {r.comment && <p className="text-slate-600 text-sm mt-1">{r.comment}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
