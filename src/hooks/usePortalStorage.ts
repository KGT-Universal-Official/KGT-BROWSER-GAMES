import { useCallback, useEffect, useState } from 'react';

export interface RecentPlayItem {
  id: string;
  playedAt: number;
}

const RECENT_STORAGE_KEY = 'kgt_pc_games_recently_played_v1';
const FAV_STORAGE_KEY = 'kgt_pc_games_favourites_v1';
const MOBILE_NOTICE_KEY = 'kgt_pc_games_mobile_notice_dismissed_v1';
const MAX_RECENT_GAMES = 10;

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function usePortalStorage() {
  const [recentlyPlayed, setRecentlyPlayed] = useState<RecentPlayItem[]>(() =>
    typeof window !== 'undefined' ? safeReadJson<RecentPlayItem[]>(RECENT_STORAGE_KEY, []) : []
  );

  const [favourites, setFavourites] = useState<string[]>(() =>
    typeof window !== 'undefined' ? safeReadJson<string[]>(FAV_STORAGE_KEY, []) : []
  );

  const [mobileNoticeDismissed, setMobileNoticeDismissed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? safeReadJson<boolean>(MOBILE_NOTICE_KEY, false) : false
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyPlayed));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyPlayed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favourites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favourites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MOBILE_NOTICE_KEY, JSON.stringify(mobileNoticeDismissed));
    } catch {
      // Ignore storage quota errors
    }
  }, [mobileNoticeDismissed]);

  const recordPlay = useCallback((gameId: string) => {
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((item) => item.id !== gameId);
      return [{ id: gameId, playedAt: Date.now() }, ...filtered].slice(0, MAX_RECENT_GAMES);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setRecentlyPlayed([]);
  }, []);

  const toggleFavourite = useCallback((gameId: string) => {
    setFavourites((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [gameId, ...prev]
    );
  }, []);

  const isFavourite = useCallback(
    (gameId: string) => favourites.includes(gameId),
    [favourites]
  );

  const dismissMobileNotice = useCallback(() => {
    setMobileNoticeDismissed(true);
  }, []);

  return {
    recentlyPlayed,
    favourites,
    mobileNoticeDismissed,
    recordPlay,
    clearHistory,
    toggleFavourite,
    isFavourite,
    dismissMobileNotice,
  };
}
