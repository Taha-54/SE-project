const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

export async function fetchApi<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options?.headers,
  };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || 'Request failed');
  return data as T;
}

export const api = {
  auth: {
    register: (body: { email: string; password: string; role?: string; fullName?: string }) =>
      fetchApi<{ user: unknown; token: string }>('/api/v1/auth/register', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    login: (email: string, password: string) =>
      fetchApi<{ user: unknown; token: string }>('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
  },
  hostels: {
    list: (params?: Record<string, string>) => {
      const q = new URLSearchParams(params).toString();
      return fetchApi<unknown[]>(`/api/v1/hostels${q ? `?${q}` : ''}`);
    },
    get: (id: string) => fetchApi<unknown>(`/api/v1/hostels/${id}`),
  },
  rooms: {
    byHostel: (hostelId: string) =>
      fetchApi<unknown[]>(`/api/v1/rooms/hostel/${hostelId}`),
  },
  reviews: {
    byHostel: (hostelId: string) =>
      fetchApi<unknown[]>(`/api/v1/reviews/hostel/${hostelId}`),
    add: (hostelId: string, rating: number, comment?: string) =>
      fetchApi<unknown>(`/api/v1/reviews/hostel/${hostelId}`, {
        method: 'POST',
        body: JSON.stringify({ rating, comment }),
      }),
  },
  foodProviders: {
    list: (params?: Record<string, string>) => {
      const q = new URLSearchParams(params).toString();
      return fetchApi<unknown[]>(`/api/v1/food-providers${q ? `?${q}` : ''}`);
    },
  },
};
