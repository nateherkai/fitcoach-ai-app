"use client";

import { Message } from "@/types";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn("flex message-animate", isUser ? "justify-end" : "justify-start")}
      role="article"
      aria-label={`Message from ${isUser ? "you" : "FitCoach AI"}`}
    >
      <div
        className={cn(
          "max-w-[75%] px-4 py-2.5 whitespace-pre-wrap",
          isUser
            ? "bg-emerald-600/90 text-white rounded-2xl rounded-br-md"
            : "bg-zinc-800/80 text-zinc-100 rounded-2xl rounded-bl-md border border-zinc-700/50"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
