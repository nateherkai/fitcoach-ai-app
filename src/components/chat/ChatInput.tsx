"use client";

import { useState, useCallback, KeyboardEvent, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSend, isLoading, disabled }: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(() => {
    if (value.trim() && !isLoading && !disabled) {
      onSend(value.trim());
      setValue("");
    }
  }, [value, isLoading, disabled, onSend]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120
      )}px`;
    }
  }, [value]);

  return (
    <div className="p-4 border-t border-zinc-800">
      <div className="flex gap-3 items-end">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask your fitness coach..."
          disabled={isLoading || disabled}
          rows={1}
          className={cn(
            "flex-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl",
            "text-white placeholder-zinc-500 resize-none",
            "focus:outline-none focus:ring-1 focus:ring-emerald-500/50 focus:border-emerald-500/50",
            "transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        />
        <button
          onClick={handleSubmit}
          disabled={!value.trim() || isLoading || disabled}
          className={cn(
            "px-4 py-3 bg-emerald-600 text-white rounded-xl font-medium",
            "hover:bg-emerald-500 transition-colors duration-200",
            "focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-zinc-900",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-emerald-600"
          )}
          aria-label="Send message"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
          </svg>
        </button>
      </div>
      <p className="mt-2 text-xs text-zinc-500 text-center">
        Press Enter to send, Shift+Enter for new line
      </p>
    </div>
  );
}
