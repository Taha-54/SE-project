'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type FoodProvider = {
  id: string;
  name: string;
  address: string;
  city: string;
  area: string;
  hygieneScore: number | null;
  rating: number | null;
  deliveryTiming: string | null;
  description: string | null;
};

export default function FoodPage() {
  const [providers, setProviders] = useState<FoodProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');

  useEffect(() => {
    const params = city ? { city } : undefined;
    api.foodProviders
      .list(params)
      .then((data) => setProviders(data as FoodProvider[]))
      .catch(() => setProviders([]))
      .finally(() => setLoading(false));
  }, [city]);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-24 py-12">
      <h1 className="uppercase text-3xl md:text-4xl font-normal mb-2">
        Maa k Hath ka Khana
      </h1>
      <p className="text-slate-600 mb-8 max-w-xl">
        Home-cooked food providers near hostels. Compare hygiene scores and
        delivery timing.
      </p>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Filter by city (e.g. Islamabad)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-slate-200 rounded px-4 py-2 w-full md:w-72 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {loading ? (
        <p className="text-slate-600">Loading...</p>
      ) : providers.length === 0 ? (
        <p className="text-slate-600">No food providers found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((p) => (
            <div
              key={p.id}
              className="bg-white p-6 rounded-lg shadow-md border border-slate-100 hover:shadow-lg transition-shadow"
            >
              <div className="text-3xl mb-3">🍱</div>
              <h2 className="font-bold text-xl">{p.name}</h2>
              <p className="text-slate-600 text-sm mt-1">
                {p.area}, {p.city}
              </p>
              <p className="text-slate-500 text-sm">{p.address}</p>
              <div className="flex gap-4 mt-3 text-sm font-medium">
                {p.hygieneScore != null && (
                  <span className="text-primary-500">Hygiene: {p.hygieneScore}/5</span>
                )}
                {p.rating != null && (
                  <span className="text-primary-500">Rating: {p.rating}/5</span>
                )}
              </div>
              {p.deliveryTiming && (
                <p className="text-slate-600 text-sm mt-2">
                  Delivery: {p.deliveryTiming}
                </p>
              )}
              {p.description && (
                <p className="text-slate-500 text-sm mt-2">{p.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
