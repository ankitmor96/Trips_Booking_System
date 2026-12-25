import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'wanderly_wishlist';

function readStoredWishlist() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isFinite(Number(id))) : [];
  } catch {
    return [];
  }
}

/**
 * Client-side wishlist hook persisted to localStorage.
 * Does not modify Firestore or backend schemas.
 */
export function useWishlist() {
  const [savedIds, setSavedIds] = useState(readStoredWishlist);

  useEffect(() => {
    const handleSync = (event) => {
      if (event.type === 'storage' && event.key !== STORAGE_KEY) return;
      setSavedIds(readStoredWishlist());
    };
    window.addEventListener('storage', handleSync);
    window.addEventListener('wanderly:wishlist', handleSync);
    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('wanderly:wishlist', handleSync);
    };
  }, []);

  const toggleSave = useCallback((tripId) => {
    const numericId = Number(tripId);
    setSavedIds((prev) => {
      const next = prev.includes(numericId)
        ? prev.filter((id) => id !== numericId)
        : [...prev, numericId];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event('wanderly:wishlist'));
      } catch {
        // Ignore storage quota or private mode failures.
      }
      return next;
    });
  }, []);

  const isSaved = useCallback((tripId) => savedIds.includes(Number(tripId)), [savedIds]);

  return { savedIds, toggleSave, isSaved, savedCount: savedIds.length };
}
