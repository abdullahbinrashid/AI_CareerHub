"use client";

import { DefaultChatTransport, type UIMessage } from "ai";
import { useChat } from "@ai-sdk/react";
import { ArrowUp, Bot, CircleStop, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function messageText(message: UIMessage) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function ChatMessage({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";
  const text = messageText(message);

  if (!text && !isUser) {
    return null;
  }

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--foreground)] text-[var(--lime)]">
          <Bot size={16} aria-hidden="true" />
        </span>
      )}
      <div
        className={`max-w-[min(85%,42rem)] whitespace-pre-wrap px-4 py-3 text-sm leading-7 ${
          isUser
            ? "bg-[var(--foreground)] text-white"
            : "border border-[var(--line)] bg-white text-[var(--foreground)]"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

export function Chat() {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const shouldFollowRef = useRef(true);
  const { messages, sendMessage, stop, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const isGenerating = status === "submitted" || status === "streaming";

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement || !shouldFollowRef.current) {
      return;
    }

    scrollElement.scrollTop = scrollElement.scrollHeight;
  }, [messages]);

  const handleScroll = () => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) {
      return;
    }

    const distanceFromBottom =
      scrollElement.scrollHeight -
      scrollElement.scrollTop -
      scrollElement.clientHeight;
    shouldFollowRef.current = distanceFromBottom < 96;
  };

  const submit = () => {
    const message = input.trim();
    if (!message || isGenerating) {
      return;
    }

    shouldFollowRef.current = true;
    setInput("");
    void sendMessage({ text: message });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <section className="mt-10 overflow-hidden border border-[var(--line)] bg-[#f7fbf8]">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex min-h-[24rem] max-h-[56vh] flex-col gap-6 overflow-y-auto p-5 sm:p-8"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <div className="m-auto max-w-md text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--lime)] text-[var(--foreground)]">
              <Bot size={23} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-semibold">
              Start with what is next.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
              Ask about an internship, your resume, interview preparation, or a
              career decision you are thinking through.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
        {status === "submitted" && (
          <div className="flex items-center gap-3 text-sm text-[var(--ink-muted)]">
            <span className="flex gap-1" aria-label="Assistant is thinking">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3b7b5d]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3b7b5d] [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3b7b5d] [animation-delay:300ms]" />
            </span>
            Thinking through it...
          </div>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="border-t border-[#f0b4aa] bg-[#fff3f0] px-5 py-3 text-sm text-[#9d4437] sm:px-8"
        >
          Something went wrong while reaching your assistant. Please try again.
        </p>
      )}

      <div className="border-t border-[var(--line)] bg-white p-4 sm:p-5">
        <div className="flex items-end gap-3">
          <label className="sr-only" htmlFor="career-assistant-input">
            Message the AI Career Assistant
          </label>
          <textarea
            id="career-assistant-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
            rows={2}
            placeholder="What would you like to work through?"
            className="min-h-12 flex-1 resize-none border border-[var(--line)] bg-[#f7fbf8] px-4 py-3 text-sm outline-none transition focus:border-[#3b7b5d] disabled:opacity-60"
          />
          {isGenerating ? (
            <button
              type="button"
              onClick={stop}
              className="flex h-12 shrink-0 items-center gap-2 bg-[var(--coral)] px-4 text-sm font-bold text-[var(--foreground)] transition hover:brightness-95 focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d]"
            >
              <CircleStop size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={!input.trim()}
              aria-label="Send message"
              className="flex h-12 w-12 shrink-0 items-center justify-center bg-[var(--foreground)] text-[var(--lime)] transition hover:bg-[#31533f] disabled:cursor-not-allowed disabled:opacity-40 focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d]"
            >
              <Send size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-3 flex items-center gap-1 text-xs text-[var(--ink-muted)]">
          <ArrowUp size={12} aria-hidden="true" /> Enter to send, Shift + Enter
          for a new line
        </p>
      </div>
    </section>
  );
}
