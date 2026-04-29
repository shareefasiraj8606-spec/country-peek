import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "country-peek:favourites";
const CHANGE_EVENT = "country-peek:favourites-changed";

function readFavourites() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeFavourites(nextFavourites) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFavourites));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useFavourites() {
  const [favouriteIds, setFavouriteIds] = useState(readFavourites);
  const favouriteSet = useMemo(() => new Set(favouriteIds), [favouriteIds]);

  useEffect(() => {
    function syncFavourites() {
      setFavouriteIds(readFavourites());
    }

    window.addEventListener("storage", syncFavourites);
    window.addEventListener(CHANGE_EVENT, syncFavourites);

    return () => {
      window.removeEventListener("storage", syncFavourites);
      window.removeEventListener(CHANGE_EVENT, syncFavourites);
    };
  }, []);

  const toggleFavourite = useCallback((countryCode) => {
    setFavouriteIds((currentFavourites) => {
      const nextFavourites = currentFavourites.includes(countryCode)
        ? currentFavourites.filter((code) => code !== countryCode)
        : [...currentFavourites, countryCode];

      writeFavourites(nextFavourites);
      return nextFavourites;
    });
  }, []);

  const clearFavourites = useCallback(() => {
    writeFavourites([]);
    setFavouriteIds([]);
  }, []);

  return {
    favouriteIds,
    isFavourite: (countryCode) => favouriteSet.has(countryCode),
    toggleFavourite,
    clearFavourites,
  };
}
