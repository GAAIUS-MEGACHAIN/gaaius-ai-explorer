// Simple API utility for Quantora React components

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const api = {
  async get<T = unknown>(url: string): Promise<{ data: T }> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(await res.text());
    return { data: await res.json() as T };
  },
  async post<T = unknown, B extends Json = Json>(url: string, body: B): Promise<{ data: T }> {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(await res.text());
    return { data: await res.json() as T };
  },
};
export default api;
