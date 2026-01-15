"use client";

import { UserStats } from "@/types";
import { formatDate } from "@/lib/utils";

interface StatsCardProps {
  stats: UserStats;
}

export function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50">
      <h4 className="text-sm font-medium text-zinc-300 mb-3">Your Stats</h4>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs text-zinc-500">Total Messages</span>
          <span className="text-sm font-medium text-zinc-200">
            {stats.totalMessages}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-zinc-500">Current Streak</span>
          <span className="text-sm font-medium text-zinc-200">
            {stats.currentStreak} {stats.currentStreak === 1 ? "day" : "days"}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-zinc-500">Best Streak</span>
          <span className="text-sm font-medium text-zinc-200">
            {stats.longestStreak} {stats.longestStreak === 1 ? "day" : "days"}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-zinc-500">Member Since</span>
          <span className="text-sm font-medium text-zinc-200">
            {formatDate(stats.memberSince)}
          </span>
        </div>
      </div>
    </div>
  );
}
