import { Level } from "@/types";

export const LEVELS: Level[] = [
  {
    number: 1,
    title: "Rookie",
    minMessages: 0,
    maxMessages: 10,
    color: "amber",
  },
  {
    number: 2,
    title: "Dedicated",
    minMessages: 11,
    maxMessages: 25,
    color: "zinc",
  },
  {
    number: 3,
    title: "Warrior",
    minMessages: 26,
    maxMessages: 50,
    color: "yellow",
  },
  {
    number: 4,
    title: "Champion",
    minMessages: 51,
    maxMessages: 100,
    color: "cyan",
  },
  {
    number: 5,
    title: "Legend",
    minMessages: 101,
    maxMessages: Infinity,
    color: "purple",
  },
];

export const QUICK_PROMPTS = [
  "Create a 30-minute HIIT workout",
  "What should I eat after working out?",
  "How do I stay motivated to exercise?",
  "Design a beginner strength routine",
];

export const STORAGE_KEYS = {
  SESSION_ID: "fitcoach-session-id",
  GAMIFICATION: "fitcoach-gamification",
  MESSAGES: "fitcoach-messages",
};
