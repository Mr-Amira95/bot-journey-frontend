import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useStyle } from "@/context/StyleContext";
import { chatStore, generateSessionId, type ChatSession } from "@/lib/chatStore";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED = [
  "What does BotJourney do?",
  "How does Databricks power your platform?",
  "Which industries do you serve?",
  "How do I get started?",
];

const INITIAL_MSG: Message = {
  role: "assistant",
  content: "Hi! I'm BotJourney's AI assistant. I can answer questions about our Databricks-powered data intelligence platform. How can I help you?",
};

export function ChatWidget() {
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MSG]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sessionRef = useRef<ChatSession>({
    id: generateSessionId(),
    startedAt: new Date().toISOString(),
    lastMessageAt: new Date().toISOString(),
    pageUrl: window.location.pathname,
    messages: [{ role: "assistant", content: INITIAL_MSG.content, timestamp: new Date().toISOString() }],
  });

  useEffect(() => {
    chatStore.seedDemoSessions();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const persistSession = (msgs: Message[]) => {
    const session = sessionRef.current;
    session.messages = msgs.map(m => ({
      role: m.role,
      content: m.content,
      timestamp: new Date().toISOString(),
    }));
    session.lastMessageAt = new Date().toISOString();
    chatStore.saveSession(session);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || streaming) return;

    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setStreaming(true);

    const assistantMsg: Message = { role: "assistant", content: "" };
    setMessages([...newMessages, assistantMsg]);

    try {
      const base = import.meta.env.BASE_URL.replace(/\/$/, "");
      const res = await fetch(`${base}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.content) {
                full += data.content;
                setMessages((prev) => {
                  const updated = [...prev];
                  updated[updated.length - 1] = { role: "assistant", content: full };
                  return updated;
                });
              }
            } catch {}
          }
        }
      }

      const finalMsgs = [...newMessages, { role: "assistant" as const, content: full }];
      persistSession(finalMsgs);
    } catch {
      const errMsgs: Message[] = [...newMessages, {
        role: "assistant",
        content: "Sorry, I'm having trouble connecting right now. Please try again or contact us at hello@botjourney.ai.",
      }];
      setMessages(errMsgs);
      persistSession(errMsgs);
    } finally {
      setStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="fixed bottom-6 end-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[340px] sm:w-[380px] rounded-2xl overflow-hidden shadow-2xl border border-border bg-background flex flex-col"
            style={{ height: "500px" }}
          >
            <div className="px-4 py-3.5 flex items-center gap-3 flex-shrink-0" style={{ background: accentColor }}>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-white">BotJourney Assistant</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block" />
                  <span className="text-[11px] text-white/70">Online</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${msg.role === "user" ? "text-white" : "bg-muted"}`}
                    style={msg.role === "user" ? { background: accentColor } : {}}
                  >
                    {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5 text-muted-foreground" />}
                  </div>
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.role === "user" ? "text-white rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm"}`}
                    style={msg.role === "user" ? { background: accentColor } : {}}
                  >
                    {msg.content || (
                      <span className="flex gap-1 items-center py-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs text-muted-foreground px-1">Suggested questions:</p>
                  {SUGGESTED.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="block w-full text-start text-xs px-3 py-2 rounded-xl border border-border hover:bg-muted/50 transition-colors text-muted-foreground"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="px-3 py-3 border-t border-border flex-shrink-0">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about BotJourney..."
                  disabled={streaming}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || streaming}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white transition-all disabled:opacity-40"
                  style={{ background: accentColor }}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white relative"
        style={{ background: accentColor, boxShadow: `0 8px 30px ${accentColor}50` }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!open && <span className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-green-400 border-2 border-background" />}
      </motion.button>
    </div>
  );
}
