export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface Level {
  number: number;
  title: string;
  minMessages: number;
  maxMessages: number;
  color: string;
}

export interface GamificationData {
  totalMessages: number;
  lastActiveDate: string;
  currentStreak: number;
  longestStreak: number;
  firstMessageDate: string;
}

export interface UserStats {
  totalMessages: number;
  currentStreak: number;
  longestStreak: number;
  memberSince: string;
}
