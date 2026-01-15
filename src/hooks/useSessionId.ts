"use client";

import { useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { generateId } from "@/lib/utils";

export function useSessionId(): string {
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    let id = window.localStorage.getItem(STORAGE_KEYS.SESSION_ID);
    if (!id) {
      id = generateId();
      window.localStorage.setItem(STORAGE_KEYS.SESSION_ID, id);
    }
    setSessionId(id);
  }, []);

  return sessionId;
}
