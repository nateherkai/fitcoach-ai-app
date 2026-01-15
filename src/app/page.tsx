"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { ChatContainer } from "@/components/chat/ChatContainer";
import { GamificationPanel } from "@/components/gamification/GamificationPanel";
import { useGamification } from "@/hooks/useGamification";

export default function Home() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { addMessage } = useGamification();

  const handleMessageSent = useCallback(() => {
    addMessage();
  }, [addMessage]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <Header
        onMenuClick={() => setIsDrawerOpen(true)}
        showMenuButton={true}
      />

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 p-4 overflow-hidden">
          <ChatContainer onMessageSent={handleMessageSent} />
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-80 p-4 pl-0">
          <GamificationPanel />
        </aside>
      </main>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
