"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Sparkles, X, Send, Bot, User, RefreshCw, ArrowRight } from "lucide-react";
import { askPortfolioAssistant } from "@/lib/assistantClient";
import { useDialogFocus } from "@/lib/useDialogFocus";

interface Message {
  role: "assistant" | "user";
  text: string;
  category?: string;
  suggestedQuestions?: string[];
  relevantProjects?: string[];
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    text: `Hi! I am **Mohan's AI Assistant**. I can answer any questions about his 6 projects, technical skills, coursework, and internship experience.

How can I help you learn more about Mohan?`,
    suggestedQuestions: [
      "Why should we hire Mohan for software or AI roles?",
      "How does VIDURA keep code running safely offline?",
      "How does BLINK stop photo spoofing during face login?",
      "How does VARUNA find the best shipping routes and costs?",
    ],
    timestamp: "Now",
  },
];

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AiAssistantDrawer({ isOpen, onClose }: AiAssistantDrawerProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useDialogFocus({
    isOpen,
    containerRef: drawerRef,
    onClose,
    initialFocusRef: inputRef,
    lockScroll: false,
  });

  const handleSendMessage = async (queryText?: string) => {
    const q = (queryText || inputQuery).trim();
    if (!q || isLoading) return;

    const userMessage: Message = {
      role: "user",
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery("");
    setIsLoading(true);

    try {
      const data = await askPortfolioAssistant(q);

      const botMessage: Message = {
        role: "assistant",
        text: data.answer,
        category: data.category,
        suggestedQuestions: data.suggestedQuestions,
        relevantProjects: data.relevantProjects,
        timestamp: data.timestamp || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        role: "assistant",
        text: "Sorry, I ran into an issue finding that information. Please try one of the suggested questions below or ask about projects like VIDURA, BLINK, or VARUNA directly.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={drawerRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Mohan's AI Assistant"
      className="glass-blur fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[94vw] sm:w-[460px] max-w-[480px] h-[580px] rounded-lg flex flex-col overflow-hidden font-sans"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-elevated/80 border-b border-line/10">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-sm bg-accent/15 border border-accent/25 text-accent">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-bold text-fg font-display flex items-center gap-1.5">
              <span>Mohan&apos;s AI Assistant</span>
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-dot" />
            </div>
            <div className="text-[11px] text-fg-subtle font-sans">
              Portfolio Assistant &middot; 6 Projects &amp; Work
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-sm hover:bg-line/[0.08] text-fg-subtle hover:text-fg transition-colors cursor-pointer"
          aria-label="Close assistant"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans bg-base/85">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col space-y-1.5 ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[10px] text-fg-subtle font-mono">
              {msg.role === "assistant" ? (
                <>
                  <Bot className="w-3 h-3 text-accent" aria-hidden="true" />
                  <span>AI Twin</span>
                  {msg.category && <span>&middot; {msg.category}</span>}
                </>
              ) : (
                <>
                  <User className="w-3 h-3 text-fg-muted" aria-hidden="true" />
                  <span>You</span>
                </>
              )}
              <span>&middot; {msg.timestamp}</span>
            </div>

            <div
              className={`p-3.5 rounded-md max-w-[90%] leading-relaxed ${
                msg.role === "user"
                  ? "bg-accent-solid text-accent-on rounded-tr-none font-medium"
                  : "bg-elevated text-fg border border-line/10 rounded-tl-none whitespace-pre-wrap"
              }`}
            >
              {msg.text}
            </div>

            {/* Relevant Project Quick Link */}
            {msg.relevantProjects && msg.relevantProjects.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {msg.relevantProjects.map((pSlug) => (
                  <Link
                    key={pSlug}
                    href={`/projects/${pSlug}`}
                    onClick={onClose}
                    className="px-2.5 py-1 rounded-sm bg-accent/15 text-accent border border-accent/25 text-[11px] font-mono flex items-center gap-1 hover:bg-accent/25 transition-colors"
                  >
                    <span>Read {pSlug.toUpperCase()} Case Study</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            {/* Suggested Follow-up Questions */}
            {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
              <div className="space-y-1 pt-1.5">
                <div className="text-[10px] font-mono text-fg-subtle uppercase tracking-wider">
                  Suggested Prompts:
                </div>
                <div className="flex flex-wrap gap-1">
                  {msg.suggestedQuestions.map((sq, sqIdx) => (
                    <button
                      type="button"
                      key={sqIdx}
                      onClick={() => handleSendMessage(sq)}
                      className="px-2.5 py-1 rounded-sm bg-elevated hover:border-accent/40 text-fg-muted hover:text-fg border border-line/10 text-[11px] font-sans text-left transition-colors cursor-pointer"
                    >
                      {sq}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs font-mono text-accent p-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            <span>Finding details from Mohan&apos;s portfolio...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="p-3 bg-elevated/80 border-t border-line/10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about Mohan's projects, skills, or experience..."
            aria-label="Ask Mohan's AI Assistant"
            className="flex-1 px-3.5 py-2 rounded-sm bg-base/80 border border-line/10 text-fg placeholder:text-fg-subtle text-xs font-sans focus:outline-none focus:border-accent transition-colors"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            aria-label="Send message"
            className="p-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-on disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
