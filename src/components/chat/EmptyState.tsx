"use client";

import { QUICK_PROMPTS } from "@/lib/constants";

interface EmptyStateProps {
  onPromptClick: (prompt: string) => void;
}

export function EmptyState({ onPromptClick }: EmptyStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 mb-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-8 h-8 text-emerald-500"
        >
          <path
            fillRule="evenodd"
            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-zinc-200 mb-2">
        Ready to crush your goals?
      </h3>
      <p className="text-sm text-zinc-500 max-w-xs mb-6">
        Start a conversation with your AI fitness coach. Ask about workouts,
        nutrition, or motivation.
      </p>

      <div className="w-full max-w-md space-y-2">
        <p className="text-xs text-zinc-600 uppercase tracking-wide mb-3">
          Try asking
        </p>
        <div className="grid gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => onPromptClick(prompt)}
              className="px-4 py-3 text-left text-sm text-zinc-300 bg-zinc-800/50
                         border border-zinc-700/50 rounded-lg
                         hover:bg-zinc-800 hover:border-zinc-600
                         transition-all duration-200"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
