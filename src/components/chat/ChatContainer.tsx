"use client";

import { useCallback } from "react";
import { useChat } from "@/hooks/useChat";
import { useSessionId } from "@/hooks/useSessionId";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { EmptyState } from "./EmptyState";

interface ChatContainerProps {
  onMessageSent: () => void;
}

export function ChatContainer({ onMessageSent }: ChatContainerProps) {
  const { messages, isLoading, error, sendMessage, clearError } = useChat();
  const sessionId = useSessionId();

  const handleSend = useCallback(
    async (content: string) => {
      await sendMessage(content, sessionId);
      onMessageSent();
    },
    [sendMessage, sessionId, onMessageSent]
  );

  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col h-full bg-[var(--bg-surface)] rounded-2xl border border-zinc-800/50">
      {error && (
        <div className="mx-4 mt-4 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-between">
          <p className="text-sm text-red-400">{error}</p>
          <button
            onClick={clearError}
            className="text-red-400 hover:text-red-300 transition-colors"
            aria-label="Dismiss error"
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
        </div>
      )}

      {hasMessages ? (
        <MessageList messages={messages} isLoading={isLoading} />
      ) : (
        <EmptyState onPromptClick={handleSend} />
      )}

      <ChatInput
        onSend={handleSend}
        isLoading={isLoading}
        disabled={!sessionId}
      />
    </div>
  );
}
