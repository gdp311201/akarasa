'use client';

import { useEffect, useState } from 'react';

export interface UseGuestNameOptions {
  /** fallback if URL ?to= is missing. Default "Tamu Undangan" */
  fallback?: string;
}

/**
 * useGuestName — read personalized guest name from URL `?to=` param.
 *
 * Pattern (from envelope.id):
 * - URL: https://akarasa.id/i/putri-budi?to=Bapak+Andi
 * - Decode: replace "+" with space, decodeURIComponent
 * - Fallback: "Tamu Undangan" if param missing/empty
 *
 * Split invitation (premium tier) also uses ?id=guest_xxx for per-guest
 * token tracking — handled separately in `useGuestToken()`.
 */
export function useGuestName(options: UseGuestNameOptions = {}): {
  name: string;
  isPersonalized: boolean;
} {
  const { fallback = 'Tamu Undangan' } = options;
  const [name, setName] = useState(fallback);
  const [isPersonalized, setIsPersonalized] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      const decoded = decodeURIComponent(to.replace(/\+/g, ' ')).trim();
      if (decoded) {
        setName(decoded);
        setIsPersonalized(true);
      }
    }
  }, []);

  return { name, isPersonalized };
}

/**
 * useGuestToken — read guest token from URL `?id=` param.
 * Use with backend lookup to validate guest + auto-fill RSVP form.
 */
export function useGuestToken(): string | null {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) setToken(id);
  }, []);

  return token;
}
