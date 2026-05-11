import { useState, useRef } from "react";
import { ChevronDown, ChevronUp, Trash2, Plus, GripVertical } from "lucide-react";

const INPUT_STYLE: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.06)",
  border: "1.5px solid rgba(255,255,255,0.1)",
  borderRadius: 10,
  padding: "10px 14px",
  color: "#fff",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

function useInputFocus() {
  return {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      e.target.style.borderColor = "rgba(226,107,61,0.7)";
      e.target.style.boxShadow = "0 0 0 3px rgba(226,107,61,0.12)";
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      e.target.style.borderColor = "rgba(255,255,255,0.1)";
      e.target.style.boxShadow = "none";
    },
  };
}

export function SectionBox({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 24, marginBottom: 20 }}>
      <div className="mb-5">
        <h3 className="text-white font-semibold text-base mb-1">{title}</h3>
        {description && <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function FieldRow({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>;
}

export function TextField({ label, value, onChange, placeholder, hint }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; hint?: string }) {
  const focus = useInputFocus();
  return (
    <div className="space-y-1.5">
      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ ...INPUT_STYLE }}
        {...focus}
      />
      {hint && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{hint}</p>}
    </div>
  );
}

export function TextareaField({ label, value, onChange, rows = 3, placeholder, hint }: { label: string; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string; hint?: string }) {
  const focus = useInputFocus();
  return (
    <div className="space-y-1.5">
      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        style={{ ...INPUT_STYLE, resize: "vertical", lineHeight: 1.6 }}
        {...focus}
      />
      {hint && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{hint}</p>}
    </div>
  );
}

export function ToggleField({ label, value, onChange, hint }: { label: string; value: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>{label}</p>
        {hint && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{hint}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        style={{
          width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
          background: value ? "#E26B3D" : "rgba(255,255,255,0.15)",
          position: "relative", transition: "background 0.2s", flexShrink: 0,
        }}
      >
        <span style={{
          position: "absolute", top: 3, left: value ? 23 : 3,
          width: 18, height: 18, borderRadius: "50%", background: "#fff",
          transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
        }} />
      </button>
    </div>
  );
}

export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { label: string; value: string }[] }) {
  const focus = useInputFocus();
  return (
    <div className="space-y-1.5">
      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ ...INPUT_STYLE, appearance: "none" as const }}
        {...focus}
      >
        {options.map(o => <option key={o.value} value={o.value} style={{ background: "#0a1220" }}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{ width: 40, height: 36, borderRadius: 8, border: "1.5px solid rgba(255,255,255,0.1)", background: "none", cursor: "pointer", padding: 2 }}
        />
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="#E26B3D"
          style={{ ...INPUT_STYLE, flex: 1 }}
          onFocus={e => { e.target.style.borderColor = "rgba(226,107,61,0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(226,107,61,0.12)"; }}
          onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
        />
      </div>
    </div>
  );
}

export function TagsField({ label, value, onChange, hint }: { label: string; value: string[]; onChange: (v: string[]) => void; hint?: string }) {
  const [input, setInput] = useState("");

  const add = () => {
    const trimmed = input.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
      setInput("");
    }
  };

  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-1.5">
      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
          placeholder="Type and press Enter"
          style={{ ...INPUT_STYLE, flex: 1 }}
          onFocus={e => { e.target.style.borderColor = "rgba(226,107,61,0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(226,107,61,0.12)"; }}
          onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
        />
        <button type="button" onClick={add} style={{ background: "rgba(226,107,61,0.15)", border: "1px solid rgba(226,107,61,0.3)", borderRadius: 10, padding: "0 14px", color: "#E26B3D", cursor: "pointer", fontSize: 14, whiteSpace: "nowrap" }}>Add</button>
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {value.map((tag, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(226,107,61,0.12)", border: "1px solid rgba(226,107,61,0.25)", borderRadius: 20, padding: "3px 10px 3px 12px", fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
              {tag}
              <button type="button" onClick={() => remove(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", padding: 0, lineHeight: 1, fontSize: 14 }}>×</button>
            </span>
          ))}
        </div>
      )}
      {hint && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{hint}</p>}
    </div>
  );
}

export function ArrayEditor<T extends { id: string }>({
  label,
  items,
  onAdd,
  onRemove,
  onUpdate,
  onReorder,
  renderItem,
  addLabel = "Add Item",
}: {
  label?: string;
  items: T[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updated: T) => void;
  onReorder?: (newItems: T[]) => void;
  renderItem: (item: T, update: (updated: T) => void) => React.ReactNode;
  addLabel?: string;
}) {
  const [expanded, setExpanded] = useState<string | null>(items[0]?.id ?? null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const dragIdRef = useRef<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    dragIdRef.current = id;
    setDraggingId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnter = (id: string) => {
    if (dragIdRef.current && dragIdRef.current !== id) {
      setDragOverId(id);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    const sourceId = dragIdRef.current;
    if (!sourceId || sourceId === targetId || !onReorder) {
      setDraggingId(null);
      setDragOverId(null);
      return;
    }
    const newItems = [...items];
    const fromIdx = newItems.findIndex(x => x.id === sourceId);
    const toIdx = newItems.findIndex(x => x.id === targetId);
    const [moved] = newItems.splice(fromIdx, 1);
    newItems.splice(toIdx, 0, moved);
    onReorder(newItems);
    setDraggingId(null);
    setDragOverId(null);
    dragIdRef.current = null;
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverId(null);
    dragIdRef.current = null;
  };

  return (
    <div className="space-y-2">
      {label && <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>{label}</label>}
      {items.map((item, idx) => {
        const isOpen = expanded === item.id;
        const isDragging = draggingId === item.id;
        const isDragOver = dragOverId === item.id;
        return (
          <div
            key={item.id}
            onDragEnter={() => handleDragEnter(item.id)}
            onDragOver={handleDragOver}
            onDrop={e => handleDrop(e, item.id)}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${isDragOver ? "rgba(226,107,61,0.5)" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 12,
              overflow: "hidden",
              opacity: isDragging ? 0.4 : 1,
              transition: "border-color 0.15s, opacity 0.15s",
            }}
          >
            <div
              className="flex items-center gap-3 p-3 cursor-pointer select-none"
              style={{ borderBottom: isOpen ? "1px solid rgba(255,255,255,0.08)" : "none" }}
              onClick={() => setExpanded(isOpen ? null : item.id)}
            >
              <div
                draggable={!!onReorder}
                onDragStart={e => { e.stopPropagation(); handleDragStart(e, item.id); }}
                onDragEnd={handleDragEnd}
                onClick={e => e.stopPropagation()}
                style={{ cursor: onReorder ? "grab" : "default", lineHeight: 0, flexShrink: 0 }}
                title={onReorder ? "Drag to reorder" : undefined}
              >
                <GripVertical className="w-4 h-4" style={{ color: onReorder ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.15)" }} />
              </div>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>#{idx + 1}</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {(item as Record<string, unknown>).title as string || (item as Record<string, unknown>).name as string || (item as Record<string, unknown>).question as string || (item as Record<string, unknown>).label as string || `Item ${idx + 1}`}
              </span>
              <button
                type="button"
                onClick={e => { e.stopPropagation(); onRemove(item.id); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,100,100,0.5)", padding: 4, borderRadius: 6, lineHeight: 1 }}
              >
                <Trash2 className="w-4 h-4" />
              </button>
              {isOpen ? <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} /> : <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />}
            </div>
            {isOpen && (
              <div className="p-4 space-y-4">
                {renderItem(item, updated => onUpdate(item.id, updated))}
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        onClick={onAdd}
        style={{ width: "100%", padding: "10px", background: "rgba(226,107,61,0.08)", border: "1.5px dashed rgba(226,107,61,0.3)", borderRadius: 12, color: "#E26B3D", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
      >
        <Plus className="w-4 h-4" /> {addLabel}
      </button>
    </div>
  );
}
