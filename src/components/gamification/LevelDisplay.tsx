"use client";

import { Level } from "@/types";
import { LevelBadge } from "./LevelBadge";
import { ProgressBar } from "./ProgressBar";

interface LevelDisplayProps {
  level: Level;
  progress: number;
  messagesToNext: number;
  totalMessages: number;
}

export function LevelDisplay({
  level,
  progress,
  messagesToNext,
  totalMessages,
}: LevelDisplayProps) {
  const isMaxLevel = level.maxMessages === Infinity;

  return (
    <div className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50">
      <div className="flex items-center gap-4 mb-4">
        <LevelBadge level={level.number} size="lg" />
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wide">
            Level {level.number}
          </p>
          <h3 className="text-xl font-semibold text-zinc-100">{level.title}</h3>
        </div>
      </div>

      <ProgressBar progress={progress} className="mb-2" />

      <div className="flex justify-between text-xs text-zinc-500">
        <span>{totalMessages} messages</span>
        {isMaxLevel ? (
          <span className="text-emerald-400">Max Level!</span>
        ) : (
          <span>{messagesToNext} to next level</span>
        )}
      </div>
    </div>
  );
}
