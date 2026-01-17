"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AIProjectChatProps {
  onGenerate?: () => void;
}

export function AIProjectChat({ onGenerate }: AIProjectChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm here to help you create your AI bot. What is this bot for?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sample AI questions that will be asked based on conversation flow
  const aiQuestions = [
    "Which channel will this bot be used on (WhatsApp, Web, Telegram, etc)?",
    "Does it need to take payments or place orders?",
    "What kind of customer interactions should it handle?",
    "Should it integrate with any specific systems or databases?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate AI asking next question or determining readiness
    const currentMessageCount = messages.length + 1;
    let aiResponse: string;

    if (currentMessageCount < 4) {
      // AI asks next question
      aiResponse = aiQuestions[currentMessageCount - 1] || aiQuestions[0];
    } else {
      // AI determines requirements are sufficient
      aiResponse =
        "Great! I have enough information to generate your bot. Click 'Generate Bot' when you're ready.";
      setIsReady(true);
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: aiResponse,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scroll-smooth">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {message.role === "assistant" && (
              <Avatar className="h-8 w-8 shrink-0 rounded-lg border border-border">
                <AvatarFallback className="bg-primary text-primary-foreground rounded-lg">
                  <Sparkles className="size-4" />
                </AvatarFallback>
              </Avatar>
            )}
            <div
              className={cn(
                "flex flex-col gap-1.5 max-w-[85%] sm:max-w-[75%]",
                message.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div
                className={cn(
                  "rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm shadow-sm"
                    : "bg-muted/80 text-foreground rounded-bl-sm"
                )}
              >
                {message.content}
              </div>
              <span className="text-xs text-muted-foreground px-1">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            {message.role === "user" && (
              <Avatar className="h-8 w-8 shrink-0 rounded-lg border border-border">
                <AvatarFallback className="bg-muted text-foreground rounded-lg font-medium">
                  U
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <Avatar className="h-8 w-8 shrink-0 rounded-lg border border-border">
              <AvatarFallback className="bg-primary text-primary-foreground rounded-lg">
                <Sparkles className="size-4" />
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1.5 items-start">
              <div className="bg-muted/80 rounded-2xl rounded-bl-sm px-4 py-2.5">
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t bg-background pt-4 pb-4 px-4">
        <form onSubmit={handleSend} className="flex flex-col gap-2">
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter message here..."
              className="min-h-[44px] max-h-[200px] resize-none pr-12 py-3 text-sm"
              rows={1}
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 bottom-2 h-8 w-8 rounded-md"
              disabled={!input.trim() || isLoading}
              variant="ghost"
            >
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </div>

          {isReady && (
            <Button
                type="button"
                onClick={onGenerate}
                disabled={!isReady || isLoading}
                className="shrink-0"
                size="lg"
            >
                <Sparkles className="size-4 mr-2" />
                Generate Bot
            </Button>
          )}
        </form>

        <p className="text-xs text-muted-foreground mt-3 text-center">
          Press <kbd className="px-1.5 py-0.5 text-xs font-semibold text-muted-foreground bg-muted rounded border">Enter</kbd> to send,{" "}
          <kbd className="px-1.5 py-0.5 text-xs font-semibold text-muted-foreground bg-muted rounded border">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}
