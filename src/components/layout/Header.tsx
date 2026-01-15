"use client";

import { useGamification } from "@/hooks/useGamification";
import { LevelBadge } from "../gamification/LevelBadge";

interface HeaderProps {
  onMenuClick: () => void;
  showMenuButton: boolean;
}

export function Header({ onMenuClick, showMenuButton }: HeaderProps) {
  const { level, progressToNextLevel } = useGamification();

  return (
    <header className="h-16 px-4 flex items-center justify-between border-b border-zinc-800/50 bg-[var(--bg-surface)]">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 text-emerald-500"
          >
            <path
              fillRule="evenodd"
              d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-3.545 3.75 3.75 0 013.255 3.717z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-zinc-100">FitCoach AI</h1>
          <p className="text-xs text-zinc-500">Your personal fitness coach</p>
        </div>
      </div>

      {/* Mobile Progress Indicator + Menu Button */}
      {showMenuButton && (
        <button
          onClick={onMenuClick}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700/50 hover:bg-zinc-800 transition-colors"
          aria-label="Open progress panel"
        >
          <LevelBadge level={level.number} size="sm" />
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-zinc-200">Lv.{level.number}</span>
            <div className="w-12 h-1 bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${progressToNextLevel}%` }}
              />
            </div>
          </div>
        </button>
      )}
    </header>
  );
}
