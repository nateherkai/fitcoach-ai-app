"use client";

export function TypingIndicator() {
  return (
    <div className="flex justify-start message-animate">
      <div className="max-w-[75%] px-4 py-3 bg-zinc-800/80 rounded-2xl rounded-bl-md border border-zinc-700/50">
        <div className="flex items-center gap-1" aria-label="Coach is typing">
          <span className="typing-dot w-2 h-2 bg-zinc-400 rounded-full" />
          <span className="typing-dot w-2 h-2 bg-zinc-400 rounded-full" />
          <span className="typing-dot w-2 h-2 bg-zinc-400 rounded-full" />
        </div>
      </div>
    </div>
  );
}
