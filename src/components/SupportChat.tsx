"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useChat } from "@/hooks/use-chat";
import { SUPPORT_PROMPTS } from "@/lib/prompts";
import type { ChatReply } from "@/lib/types";

export function SupportChat() {
  const { messages, addMessage, isSending, setSending, clearMessages } = useChat();
  const [input, setInput] = useState("");
  const [showTopics, setShowTopics] = useState(false);
  const transcript = useRef<HTMLDivElement>(null);
  const topics = useRef<HTMLDivElement>(null);
  const hasConversation = messages.some(({ role }) => role === "user");

  useEffect(() => {
    const element = transcript.current;
    if (element && hasConversation) {
      element.scrollTop = topics.current ? topics.current.offsetTop - 16 : element.scrollHeight;
    }
  }, [hasConversation, messages, isSending, showTopics]);

  async function send(value: string) {
    const message = value.trim();
    if (!message || useChat.getState().isSending) return;

    const progress = useChat.getState().messages.at(-1)?.progress;
    setSending(true);
    setShowTopics(false);
    setInput("");
    addMessage({ role: "user", content: message });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, progress }),
      });
      const reply: ChatReply = await response.json();
      if (typeof reply.message !== "string") throw new Error("Invalid chat response");
      const { message: content, ...handbookReply } = reply;
      addMessage({ ...handbookReply, role: "bot", content });
    } catch {
      addMessage({
        role: "bot",
        content: "Chat is temporarily unavailable. Try again or prepare a support ticket.",
        suggestTicket: true,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <div ref={transcript} role="log" aria-label="Chat messages" className="relative flex-1 min-h-0 overflow-y-auto p-4">
        <div className="mx-auto max-w-2xl space-y-4">
          {!hasConversation && (
            <p className="text-sm text-gray-700">Choose an IT topic or describe a problem with your work device, account, or application.</p>
          )}
          {hasConversation && messages.map((message, index) => {
            const isBot = message.role === "bot";
            const Icon = isBot ? Bot : User;
            return (
              <div key={index} className={`flex items-start gap-3 ${isBot ? "" : "flex-row-reverse"}`}>
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${isBot ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className={`min-w-0 max-w-[85%] space-y-3 break-words rounded-lg px-4 py-3 text-sm ${isBot ? "bg-gray-100" : "bg-orange-600 text-white"}`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.options?.map((option) => (
                    <Button key={option} type="button" variant="outline"
                      className="flex h-auto max-w-full whitespace-normal text-left"
                      disabled={isSending || index !== messages.length - 1}
                      onClick={() => send(option)}>
                      {option}
                    </Button>
                  ))}
                  {message.solutions?.map((solution, solutionIndex) => (
                    <div key={solutionIndex} className="rounded-lg bg-orange-50 p-3">
                      {solution.title && <h3 className="mb-2 font-semibold">{solution.title}</h3>}
                      <ol className="list-decimal space-y-1 pl-5">
                        {solution.solution.map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}
                      </ol>
                    </div>
                  ))}
                  {message.source && (
                    <p className="text-xs text-gray-600">
                      {message.source === "mongodb" ? "Source: MongoDB IT handbook" : "Source: bundled IT handbook"}
                      {message.progress && ` · Approach ${message.progress.step + 1}`}
                    </p>
                  )}
                  {message.followUp && (
                    <div className="space-y-2 border-t border-orange-200 pt-3">
                      <p className="font-medium">{message.followUp}</p>
                      <div className="flex flex-wrap gap-2">
                        <Button type="button" variant="outline" size="sm"
                          disabled={isSending || index !== messages.length - 1} onClick={() => send("Yes, it worked")}>
                          Yes, it worked
                        </Button>
                        <Button type="button" variant="outline" size="sm"
                          disabled={isSending || index !== messages.length - 1} onClick={() => send("No, still happening")}>
                          No, still happening
                        </Button>
                      </div>
                    </div>
                  )}
                  {message.suggestTicket && (
                    <Link className="inline-block font-medium text-orange-800 underline"
                      href={message.ticketSubject
                        ? { pathname: "/ticket", query: { issue: message.ticketSubject } }
                        : "/ticket"}>
                      Raise a support ticket
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
          {isSending && <p className="text-sm text-gray-600">Searching the IT handbook…</p>}
          {(!hasConversation || showTopics) && (
            <div ref={topics} className="grid gap-2">
              {SUPPORT_PROMPTS.map(({ title, icon }) => (
                <Button key={title} type="button" variant="outline"
                  className="h-auto justify-start whitespace-normal text-left hover:bg-orange-50"
                  disabled={isSending} onClick={() => send(title)}>
                  <span aria-hidden>{icon}</span>
                  {title}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      <form className="border-t bg-white p-4" onSubmit={(event) => {
        event.preventDefault();
        void send(input);
      }}>
        <div className="mx-auto max-w-2xl">
          {hasConversation && (
            <div className="mb-2 flex gap-4">
              <button type="button" className="text-sm text-orange-800 underline"
                aria-expanded={showTopics} onClick={() => setShowTopics(!showTopics)}>
                {showTopics ? "Hide topics" : "Browse topics"}
              </button>
              <button type="button" className="text-sm text-orange-800 underline" disabled={isSending}
                onClick={() => { clearMessages(); setInput(""); setShowTopics(false); }}>
                New chat
              </button>
            </div>
          )}
          <div className="flex gap-2">
            <input className="min-w-0 flex-1 rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
              type="text" aria-label="Message" placeholder="Type your message…"
              maxLength={2000} value={input} onChange={(event) => setInput(event.target.value)} />
            <Button type="submit" size="icon" aria-label="Send message"
              className="bg-orange-600 hover:bg-orange-700" disabled={isSending || !input.trim()}>
              <Send className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      </form>
    </>
  );
}
