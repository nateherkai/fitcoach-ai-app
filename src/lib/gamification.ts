import { Level, GamificationData } from "@/types";
import { LEVELS } from "./constants";

export function calculateLevel(messageCount: number): Level {
  for (const level of LEVELS) {
    if (messageCount <= level.maxMessages) {
      return level;
    }
  }
  return LEVELS[LEVELS.length - 1];
}

export function calculateProgress(messageCount: number): number {
  const level = calculateLevel(messageCount);
  const prevMax = level.number === 1 ? 0 : LEVELS[level.number - 2].maxMessages;
  const levelRange = level.maxMessages - prevMax;
  const progressInLevel = messageCount - prevMax;

  if (level.maxMessages === Infinity) return 100;
  return Math.min(100, Math.round((progressInLevel / levelRange) * 100));
}

export function getMessagesToNextLevel(messageCount: number): number {
  const level = calculateLevel(messageCount);
  if (level.maxMessages === Infinity) return 0;
  return level.maxMessages - messageCount + 1;
}

export function updateStreak(data: GamificationData): GamificationData {
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (data.lastActiveDate === today) {
    return data;
  }

  if (data.lastActiveDate === yesterday) {
    const newStreak = data.currentStreak + 1;
    return {
      ...data,
      lastActiveDate: today,
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, data.longestStreak),
    };
  }

  return {
    ...data,
    lastActiveDate: today,
    currentStreak: 1,
  };
}

export function createInitialGamificationData(): GamificationData {
  const today = new Date().toISOString().split("T")[0];
  return {
    totalMessages: 0,
    lastActiveDate: today,
    currentStreak: 0,
    longestStreak: 0,
    firstMessageDate: today,
  };
}
