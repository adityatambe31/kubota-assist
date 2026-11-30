import { create } from "zustand";
import {
  persist,
  createJSONStorage,
  type StateStorage,
} from "zustand/middleware";

import type { ChatReply } from "@/lib/types";

export type ChatMessage = Omit<ChatReply, "message"> & {
  role: "bot" | "user";
  content: string;
};

interface ChatState {
  messages: ChatMessage[];
  lastActivity: number;
  isInitialized: boolean;
  isSending: boolean;
  setSending: (isSending: boolean) => void;
  setMessages: (messages: ChatMessage[]) => void;
  addMessage: (message: ChatMessage) => void;
  initialize: () => void;
  clearMessages: () => void;
  updateActivity: () => void;
}

// Custom storage implementation
const storage: StateStorage = {
  getItem: (name): string | null => {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(name);
  },
  setItem: (name, value): void => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(name, value);
    }
  },
  removeItem: (name): void => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(name);
    }
  },
};

export const useChat = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      lastActivity: Date.now(),
      isInitialized: false,
      isSending: false,
      setSending: (isSending) => set({ isSending }),
      setMessages: (messages) => set({ messages }),
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
          lastActivity: Date.now(),
        })),
      updateActivity: () =>
        set((state) => ({
          ...state,
          lastActivity: Date.now(),
        })),
      initialize: () => {
        const state = get();
        if (!state.isInitialized) {
          set({
            messages: [
              {
                role: "bot",
                content:
                  "👋 Hi, I'm here to help. Please select the issue that best matches your problem:",
              },
            ],
            isInitialized: true,
            lastActivity: Date.now(),
          });
        }
      },
      clearMessages: () => set({ messages: [], isInitialized: false }),
    }),
    {
      name: "chat-storage",
      partialize: ({ messages, lastActivity, isInitialized }) => ({
        messages,
        lastActivity,
        isInitialized,
      }),
      storage: createJSONStorage(() => storage),
    }
  )
);
