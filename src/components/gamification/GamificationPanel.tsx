"use client";

import { useGamification } from "@/hooks/useGamification";
import { LevelDisplay } from "./LevelDisplay";
import { StatsCard } from "./StatsCard";
import { LEVELS } from "@/lib/constants";
import { LevelBadge } from "./LevelBadge";

interface GamificationPanelProps {
  onClose?: () => void;
  isMobile?: boolean;
}

export function GamificationPanel({ onClose, isMobile }: GamificationPanelProps) {
  const { level, totalMessages, progressToNextLevel, messagesToNextLevel, stats } =
    useGamification();

  return (
    <div className="h-full flex flex-col bg-[var(--bg-surface)] rounded-2xl border border-zinc-800/50 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800/50 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-100">Progress</h2>
        {isMobile && onClose && (
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-200 transition-colors"
            aria-label="Close panel"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll">
        <LevelDisplay
          level={level}
          progress={progressToNextLevel}
          messagesToNext={messagesToNextLevel}
          totalMessages={totalMessages}
        />

        <StatsCard stats={stats} />

        {/* Level Roadmap */}
        <div className="p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/50">
          <h4 className="text-sm font-medium text-zinc-300 mb-3">Level Roadmap</h4>
          <div className="space-y-3">
            {LEVELS.map((lvl) => {
              const isCurrentLevel = lvl.number === level.number;
              const isUnlocked = lvl.number <= level.number;

              return (
                <div
                  key={lvl.number}
                  className={`flex items-center gap-3 ${
                    isCurrentLevel ? "opacity-100" : isUnlocked ? "opacity-80" : "opacity-40"
                  }`}
                >
                  <LevelBadge level={lvl.number} size="sm" />
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${
                        isCurrentLevel ? "text-emerald-400" : "text-zinc-300"
                      }`}
                    >
                      {lvl.title}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {lvl.maxMessages === Infinity
                        ? `${lvl.minMessages}+ messages`
                        : `${lvl.minMessages}-${lvl.maxMessages} messages`}
                    </p>
                  </div>
                  {isCurrentLevel && (
                    <span className="text-xs text-emerald-400 font-medium">Current</span>
                  )}
                  {isUnlocked && !isCurrentLevel && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4 text-emerald-500"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
