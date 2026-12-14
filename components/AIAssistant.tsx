
"use client";

import { useState, useEffect, useRef, type KeyboardEvent, type FormEvent } from "react";
import { MessageCircle, Send, X, Bot, User, Sparkles, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { generateEnhancedResponse } from "@/lib/qaKnowledgeBase";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm the E-Cell SVCE assistant. I can help you with information about our programs, events, team, and services. How can I assist you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 300);

      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSend = () => {
    const prompt = inputText.trim();

    if (!prompt || isTyping) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      text: prompt,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    window.setTimeout(() => {
      const aiResponse = generateEnhancedResponse(prompt);

      const aiMessage: Message = {
        id: `${Date.now()}-assistant`,
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 700);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSend();
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating assistant launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 20 }}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open E-Cell assistant"
            className="fixed bottom-6 right-6 z-[110] flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xl shadow-primary/20 transition-shadow hover:shadow-2xl hover:shadow-primary/30 md:bottom-8 md:right-8"
          >
            <MessageCircle className="h-7 w-7" />

            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-green-500" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[120] flex items-end justify-end bg-black/20 backdrop-blur-[2px] md:inset-auto md:bottom-8 md:right-8 md:bg-transparent md:backdrop-blur-none"
          >
            <motion.section
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-label="E-Cell SVCE assistant"
              className="pointer-events-auto flex h-[100dvh] w-full flex-col overflow-hidden border border-border bg-background shadow-2xl md:h-[min(720px,82vh)] md:w-[420px] md:rounded-[1.75rem] md:shadow-[0_24px_100px_rgba(0,0,0,0.22)]"
            >
              {/* Header */}
              <div className="relative shrink-0 overflow-hidden border-b border-border bg-card px-6 py-5">
                <div className="absolute -right-8 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                      <Sparkles className="h-6 w-6" />
                      <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-[3px] border-card bg-green-500" />
                    </div>

                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-primary">
                        E-Cell SVCE
                      </p>

                      <h3 className="mt-1 font-heading text-lg font-extrabold tracking-tight text-foreground">
                        Your Assistant
                      </h3>

                      <div className="mt-1 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        <span className="text-[10px] font-medium text-muted-foreground">
                          Ready to help
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close assistant"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Conversation label */}
              <div className="flex shrink-0 items-center justify-between border-b border-border/70 px-6 py-3">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Conversation
                </span>

                <span className="text-[9px] font-medium tabular-nums text-muted-foreground">
                  {messages.length} messages
                </span>
              </div>

              {/* Messages */}
              <div
                ref={scrollRef}
                className="custom-scrollbar flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6"
              >
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex gap-3 ${
                      message.isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!message.isUser && (
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[84%] ${
                        message.isUser ? "items-end" : "items-start"
                      } flex flex-col`}
                    >
                      <div
                        className={`rounded-2xl px-4 py-3.5 text-[13px] leading-[1.75] ${
                          message.isUser
                            ? "rounded-br-md bg-primary text-primary-foreground shadow-md shadow-primary/10"
                            : "rounded-bl-md border border-border bg-card text-card-foreground"
                        }`}
                      >
                        <p className="whitespace-pre-wrap break-words">
                          {message.text}
                        </p>
                      </div>

                      <span className="mt-1.5 px-1 text-[9px] font-medium text-muted-foreground">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    {message.isUser && (
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Typing indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Bot className="h-4 w-4" />
                      </div>

                      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border bg-card px-4 py-4">
                        {[0, 1, 2].map((dot) => (
                          <span
                            key={dot}
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary"
                            style={{
                              animationDelay: `${dot * 0.15}s`,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input area */}
              <div className="shrink-0 border-t border-border bg-card/80 p-4 sm:p-5">
                <form onSubmit={handleSubmit}>
                  <div className="relative flex items-center rounded-2xl border border-border bg-background p-1.5 transition-all focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder="Ask us anything..."
                      disabled={isTyping}
                      aria-label="Your message"
                      className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[13px] text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
                    />

                    <button
                      type="submit"
                      disabled={!inputText.trim() || isTyping}
                      aria-label="Send message"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/15 transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>

                <div className="mt-3 flex items-center justify-between px-1">
                  <p className="text-[9px] font-medium text-muted-foreground">
                    E-Cell SVCE · Digital Assistant
                  </p>

                  <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                    Powered by E-Cell
                    <ArrowUpRight className="h-3 w-3 text-primary" />
                  </span>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: hsl(var(--border)) transparent;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--border));
          border-radius: 999px;
        }
      `}</style>
    </>
  );
};

export default AIAssistant;
