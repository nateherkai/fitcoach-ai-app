"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { Level, GamificationData, UserStats } from "@/types";
import { STORAGE_KEYS } from "@/lib/constants";
import {
  calculateLevel,
  calculateProgress,
  getMessagesToNextLevel,
  updateStreak,
  createInitialGamificationData,
} from "@/lib/gamification";

interface UseGamificationReturn {
  level: Level;
  totalMessages: number;
  progressToNextLevel: number;
  messagesToNextLevel: number;
  streak: number;
  addMessage: () => void;
  stats: UserStats;
}

export function useGamification(): UseGamificationReturn {
  const [data, setData] = useLocalStorage<GamificationData>(
    STORAGE_KEYS.GAMIFICATION,
    createInitialGamificationData()
  );

  const level = useMemo(
    () => calculateLevel(data.totalMessages),
    [data.totalMessages]
  );

  const progressToNextLevel = useMemo(
    () => calculateProgress(data.totalMessages),
    [data.totalMessages]
  );

  const messagesToNextLevel = useMemo(
    () => getMessagesToNextLevel(data.totalMessages),
    [data.totalMessages]
  );

  const addMessage = useCallback(() => {
    setData((prev) => {
      const updated = updateStreak(prev);
      return {
        ...updated,
        totalMessages: updated.totalMessages + 1,
      };
    });
  }, [setData]);

  const stats: UserStats = useMemo(
    () => ({
      totalMessages: data.totalMessages,
      currentStreak: data.currentStreak,
      longestStreak: data.longestStreak,
      memberSince: data.firstMessageDate,
    }),
    [data]
  );

  return {
    level,
    totalMessages: data.totalMessages,
    progressToNextLevel,
    messagesToNextLevel,
    streak: data.currentStreak,
    addMessage,
    stats,
  };
}
