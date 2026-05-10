import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminLayout } from "../Layout";
import { chatStore, type ChatSession } from "@/lib/chatStore";
import { Bot, User, Trash2, MessageSquare, Globe, Clock, Search, RefreshCw, AlertTriangle } from "lucide-react";

const ACCENT = "#E26B3D";

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
}

function groupByDate(sessions: ChatSession[]): { label: string; sessions: ChatSession[] }[] {
  const groups: Map<string, ChatSession[]> = new Map();
  for (const s of sessions) {
    const label = formatDate(s.startedAt);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(s);
  }
  return Array.from(groups.entries()).map(([label, sessions]) => ({ label, sessions }));
}

function firstUserMessage(session: ChatSession): string {
  const msg = session.messages.find(m => m.role === "user");
  return msg?.content ?? "No messages";
}

/* ─── Confirmation Dialog ─────────────────────────────────────── */
function ConfirmDialog({
  open,
  title,
  description,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onCancel}
            style={{
              position: "fixed", inset: 0, zIndex: 200,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.93, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 201,
              display: "flex", alignItems: "center", justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                pointerEvents: "auto",
                width: 380,
                background: "#161b2e",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16,
                padding: "28px 28px 24px",
                boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
              }}
            >
              {/* Icon + Title */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                  background: "rgba(255,60,60,0.12)", border: "1px solid rgba(255,60,60,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <AlertTriangle className="w-5 h-5" style={{ color: "#ff6060" }} />
                </div>
                <div>
                  <p style={{ color: "#fff", fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{title}</p>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.5 }}>{description}</p>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "0 0 20px" }} />

              {/* Buttons */}
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button
                  onClick={onCancel}
                  style={{
                    padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.6)", cursor: "pointer", transition: "all 0.15s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                >
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  style={{
                    padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    background: "rgba(220,38,38,0.85)", border: "1px solid rgba(255,80,80,0.3)",
                    color: "#fff", cursor: "pointer", transition: "all 0.15s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(220,38,38,1)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "rgba(220,38,38,0.85)")}
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─── Session list item ───────────────────────────────────────── */
function SessionListItem({ session, active, onSelect, onDelete }: {
  session: ChatSession;
  active: boolean;
  onSelect: () => void;
  onDelete: () => void;
}) {
  const userMsgs = session.messages.filter(m => m.role === "user").length;
  const preview = firstUserMessage(session);

  return (
    <div
      className="group relative flex items-start gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all mb-1"
      style={{
        background: active ? `${ACCENT}18` : "transparent",
        borderLeft: active ? `2px solid ${ACCENT}` : "2px solid transparent",
      }}
      onClick={onSelect}
    >
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ background: active ? `${ACCENT}20` : "rgba(255,255,255,0.06)" }}>
        <MessageSquare className="w-3.5 h-3.5" style={{ color: active ? ACCENT : "rgba(255,255,255,0.35)" }} />
      </div>
      <div className="flex-1 min-w-0 pr-6">
        <p className="text-sm truncate mb-0.5" style={{ color: active ? "#fff" : "rgba(255,255,255,0.7)", fontWeight: active ? 600 : 400 }}>
          {preview}
        </p>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>{formatTime(session.startedAt)}</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>·</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{userMsgs} msg{userMsgs !== 1 ? "s" : ""}</span>
          {session.pageUrl && session.pageUrl !== "/" && (
            <>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>·</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace" }} className="truncate max-w-[60px]">{session.pageUrl}</span>
            </>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={e => { e.stopPropagation(); onDelete(); }}
        className="absolute right-2 top-2.5 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md"
        style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,80,80,0.6)" }}
        title="Delete session"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

/* ─── Chat transcript ─────────────────────────────────────────── */
function ChatTranscript({ session, onDelete }: { session: ChatSession; onDelete: () => void }) {
  const userMsgs = session.messages.filter(m => m.role === "user").length;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: `${ACCENT}20`, border: `1px solid ${ACCENT}30` }}>
            <MessageSquare className="w-4 h-4" style={{ color: ACCENT }} />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{firstUserMessage(session)}</p>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="flex items-center gap-1" style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
                <Clock className="w-3 h-3" />
                {new Date(session.startedAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
                {userMsgs} user message{userMsgs !== 1 ? "s" : ""}
              </span>
              {session.pageUrl && (
                <span className="flex items-center gap-1" style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono', monospace" }}>
                  <Globe className="w-3 h-3" />
                  {session.pageUrl}
                </span>
              )}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onDelete}
          className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all"
          style={{ background: "rgba(255,60,60,0.08)", border: "1px solid rgba(255,60,60,0.2)", color: "rgba(255,100,100,0.8)", cursor: "pointer", fontSize: 13 }}
        >
          <Trash2 className="w-4 h-4" /> Delete Session
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {session.messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: i * 0.03 }}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: msg.role === "user" ? ACCENT : "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              {msg.role === "user"
                ? <User className="w-3.5 h-3.5 text-white" />
                : <Bot className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.5)" }} />
              }
            </div>
            <div className="flex flex-col gap-1" style={{ maxWidth: "70%", alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div
                className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                style={msg.role === "user"
                  ? { background: ACCENT, color: "#fff", borderRadius: "18px 18px 4px 18px" }
                  : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.85)", borderRadius: "18px 18px 18px 4px" }
                }
              >
                {msg.content}
              </div>
              {msg.timestamp && (
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'DM Mono', monospace", paddingLeft: msg.role === "user" ? 0 : 4, paddingRight: msg.role === "user" ? 4 : 0 }}>
                  {formatTime(msg.timestamp)}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Empty state ─────────────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <MessageSquare className="w-12 h-12 mb-4 opacity-20" style={{ color: "rgba(255,255,255,0.3)" }} />
      <p className="text-base font-medium" style={{ color: "rgba(255,255,255,0.3)" }}>Select a conversation</p>
      <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.2)" }}>Click a session on the left to view the transcript</p>
    </div>
  );
}

/* ─── Main page ───────────────────────────────────────────────── */
export default function ConversationsPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const reload = useCallback(() => {
    chatStore.seedDemoSessions();
    const loaded = chatStore.getSessions();
    setSessions(loaded);
    if (loaded.length > 0 && !selectedId) setSelectedId(loaded[0].id);
  }, [selectedId]);

  useEffect(() => { reload(); }, [reload]);

  const requestDelete = (id: string) => setConfirmId(id);

  const confirmDelete = () => {
    if (!confirmId) return;
    chatStore.deleteSession(confirmId);
    const next = sessions.filter(s => s.id !== confirmId);
    setSessions(next);
    if (selectedId === confirmId) setSelectedId(next[0]?.id ?? null);
    setConfirmId(null);
  };

  const cancelDelete = () => setConfirmId(null);

  const filtered = search.trim()
    ? sessions.filter(s =>
        s.messages.some(m => m.content.toLowerCase().includes(search.toLowerCase())) ||
        s.pageUrl.toLowerCase().includes(search.toLowerCase())
      )
    : sessions;

  const grouped = groupByDate(filtered);
  const selected = sessions.find(s => s.id === selectedId) ?? null;
  const totalUserMsgs = sessions.reduce((sum, s) => sum + s.messages.filter(m => m.role === "user").length, 0);

  const pendingSession = sessions.find(s => s.id === confirmId);

  return (
    <AdminLayout
      title="Conversations"
      actions={
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>
            {sessions.length} sessions · {totalUserMsgs} messages
          </span>
          <button
            onClick={reload}
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 10px", color: "rgba(255,255,255,0.5)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
      }
    >
      {/* Confirmation dialog */}
      <ConfirmDialog
        open={!!confirmId}
        title="Delete conversation?"
        description={
          pendingSession
            ? `"${firstUserMessage(pendingSession).slice(0, 60)}${firstUserMessage(pendingSession).length > 60 ? "…" : ""}" — this cannot be undone.`
            : "This conversation will be permanently deleted and cannot be recovered."
        }
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <div className="flex" style={{ height: "calc(100vh - 65px)" }}>

        {/* Session list */}
        <div className="flex-shrink-0 flex flex-col"
          style={{ width: 300, background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="px-3 py-3 flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <Search className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search conversations…"
                style={{ background: "none", border: "none", outline: "none", color: "rgba(255,255,255,0.7)", fontSize: 13, width: "100%" }}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-2 px-2">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <MessageSquare className="w-8 h-8 mb-3 opacity-20" />
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>
                  {search ? "No sessions match your search" : "No conversations yet"}
                </p>
              </div>
            ) : (
              grouped.map(({ label, sessions: groupSessions }) => (
                <div key={label} className="mb-2">
                  <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 12px 6px" }}>
                    {label}
                  </p>
                  {groupSessions.map(session => (
                    <SessionListItem
                      key={session.id}
                      session={session}
                      active={selectedId === session.id}
                      onSelect={() => setSelectedId(session.id)}
                      onDelete={() => requestDelete(session.id)}
                    />
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Transcript panel */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="h-full"
              >
                <ChatTranscript
                  session={selected}
                  onDelete={() => requestDelete(selected.id)}
                />
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
                <EmptyState />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </AdminLayout>
  );
}
