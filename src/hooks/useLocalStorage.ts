"use client";

import { useState, useEffect, useCallback } from "react";

// Global cache for cross-component sync
const cache = new Map<string, { value: unknown; listeners: Set<() => void> }>();

function getCache<T>(key: string, initialValue: T) {
  if (!cache.has(key)) {
    cache.set(key, { value: initialValue, listeners: new Set() });
  }
  return cache.get(key)!;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // Initialize from localStorage on first access
  const cacheEntry = getCache(key, initialValue);

  const [, forceUpdate] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        cacheEntry.value = JSON.parse(item);
        forceUpdate((n) => n + 1);
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
    }

    // Subscribe to updates
    const listener = () => forceUpdate((n) => n + 1);
    cacheEntry.listeners.add(listener);

    return () => {
      cacheEntry.listeners.delete(listener);
    };
  }, [key, cacheEntry]);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      try {
        const currentValue = cacheEntry.value as T;
        const valueToStore =
          value instanceof Function ? value(currentValue) : value;

        cacheEntry.value = valueToStore;

        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }

        // Notify all listeners
        cacheEntry.listeners.forEach((listener) => listener());
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, cacheEntry]
  );

  return [cacheEntry.value as T, setValue];
}
