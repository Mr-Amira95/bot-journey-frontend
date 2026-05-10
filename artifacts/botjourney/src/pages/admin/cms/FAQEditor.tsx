import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminLayout, SaveBar } from "../Layout";
import { TextField, TextareaField, SelectField } from "@/components/admin/Fields";
import { contentStore, generateId, type FAQContent, type FAQCategory, type FAQQandA } from "@/lib/contentStore";
import { Plus, Settings2, FileText, ChevronRight, Trash2, GripVertical } from "lucide-react";

const ACCENT = "#E26B3D";

type PanelView = "page-settings" | { catId: string };

function CategoryBadge({ count }: { count: number }) {
  return (
    <span style={{
      background: "rgba(255,255,255,0.08)", borderRadius: 20, padding: "1px 8px",
      fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono', monospace",
    }}>
      {count}
    </span>
  );
}

function QAItemEditor({ item, onUpdate, onRemove }: {
  item: FAQQandA;
  onUpdate: (v: FAQQandA) => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 12, overflow: "hidden", marginBottom: 8 }}>
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer select-none group"
        style={{ borderBottom: expanded ? "1px solid rgba(255,255,255,0.07)" : "none" }}
        onClick={() => setExpanded(e => !e)}
      >
        <GripVertical className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.15)" }} />
        <p className="flex-1 text-sm truncate" style={{ color: expanded ? "#fff" : "rgba(255,255,255,0.6)" }}>
          {item.question || "Untitled question"}
        </p>
        <button
          type="button"
          onClick={e => { e.stopPropagation(); onRemove(); }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,80,80,0.6)", padding: "2px 4px", borderRadius: 6, lineHeight: 1 }}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        <ChevronRight
          className="w-4 h-4 flex-shrink-0 transition-transform duration-150"
          style={{ color: "rgba(255,255,255,0.25)", transform: expanded ? "rotate(90deg)" : "rotate(0deg)" }}
        />
      </div>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{ overflow: "hidden" }}
          >
            <div className="p-4 space-y-3">
              <TextField label="Question" value={item.question} onChange={v => onUpdate({ ...item, question: v })} placeholder="Type the question here…" />
              <TextareaField label="Answer" value={item.answer} onChange={v => onUpdate({ ...item, answer: v })} rows={4} placeholder="Type the answer here…" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PageSettingsPanel({ data, onChange }: { data: FAQContent; onChange: (patch: Partial<FAQContent>) => void }) {
  return (
    <div className="p-6 space-y-5 max-w-2xl">
      <div>
        <h2 className="text-white font-semibold text-base mb-1">/faq Page Settings</h2>
        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>The heading, subtitle and search bar shown on the dedicated FAQ page.</p>
      </div>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20 }} className="space-y-4">
        <TextField label="Page Title" value={data.pageTitle} onChange={v => onChange({ pageTitle: v })} />
        <TextareaField label="Page Subtitle" value={data.pageSubtitle} onChange={v => onChange({ pageSubtitle: v })} rows={2} />
        <TextField label="Search Placeholder" value={data.searchPlaceholder} onChange={v => onChange({ searchPlaceholder: v })} hint="Placeholder text inside the search bar" />
      </div>
    </div>
  );
}

function CategoryPanel({ cat, onUpdate }: { cat: FAQCategory; onUpdate: (updated: FAQCategory) => void }) {
  const addItem = () => onUpdate({ ...cat, items: [...cat.items, { id: generateId(), question: "New Question", answer: "" }] });
  const removeItem = (id: string) => onUpdate({ ...cat, items: cat.items.filter(i => i.id !== id) });
  const updateItem = (id: string, updated: FAQQandA) => onUpdate({ ...cat, items: cat.items.map(i => i.id === id ? updated : i) });

  return (
    <div className="p-6 space-y-5 max-w-2xl">
      <div>
        <h2 className="text-white font-semibold text-base mb-1">{cat.label}</h2>
        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>
          {cat.items.length} question{cat.items.length !== 1 ? "s" : ""} in this category.
        </p>
      </div>

      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20 }}>
        <TextField label="Category Label" value={cat.label} onChange={v => onUpdate({ ...cat, label: v })} hint="Shown in the tab bar on the /faq page" />
      </div>

      <div>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 10 }}>
          Questions <span style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace" }}>({cat.items.length})</span>
        </p>
        {cat.items.map(item => (
          <QAItemEditor
            key={item.id}
            item={item}
            onUpdate={updated => updateItem(item.id, updated)}
            onRemove={() => removeItem(item.id)}
          />
        ))}
        <button
          type="button"
          onClick={addItem}
          style={{ width: "100%", padding: "10px", background: `${ACCENT}08`, border: `1.5px dashed ${ACCENT}30`, borderRadius: 10, color: ACCENT, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 4 }}
        >
          <Plus className="w-4 h-4" /> Add Question
        </button>
      </div>
    </div>
  );
}

export default function FAQEditor() {
  const [data, setData] = useState<FAQContent>(() => contentStore.get("faq"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  const [view, setView] = useState<PanelView>("page-settings");

  const update = useCallback((patch: Partial<FAQContent>) => {
    setData(d => ({ ...d, ...patch }));
    setDirty(true);
    setSaved(false);
  }, []);

  const handleSave = () => {
    contentStore.save("faq", data);
    setDirty(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setData(contentStore.reset("faq"));
    setDirty(false);
    setSaved(false);
    setView("page-settings");
  };

  const addCategory = () => {
    const id = generateId();
    update({ categories: [...data.categories, { id, key: id, label: "New Category", items: [] }] });
    setView({ catId: id });
  };

  const removeCategory = (id: string) => {
    update({ categories: data.categories.filter(c => c.id !== id) });
    setView("page-settings");
  };

  const updateCategory = useCallback((id: string, updated: FAQCategory) => {
    setData(d => ({ ...d, categories: d.categories.map(c => c.id === id ? updated : c) }));
    setDirty(true);
    setSaved(false);
  }, []);

  const totalQuestions = data.categories.reduce((sum, c) => sum + c.items.length, 0);
  const isPageSettings = view === "page-settings";
  const activeCatId = typeof view === "object" ? view.catId : null;
  const activeCat = activeCatId ? data.categories.find(c => c.id === activeCatId) ?? null : null;

  return (
    <AdminLayout
      title="FAQ"
      actions={
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>
          {data.categories.length} categories · {totalQuestions} questions
        </span>
      }
    >
      <div className="flex" style={{ height: "calc(100vh - 65px)" }}>

        {/* Left sidebar */}
        <div className="flex-shrink-0 flex flex-col" style={{ width: 260, background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
          <div className="flex-1 overflow-y-auto py-3 px-2">

            <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em", padding: "2px 10px 6px", textTransform: "uppercase" }}>Page</p>

            <button
              onClick={() => setView("page-settings")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-2 text-left transition-all"
              style={{ background: isPageSettings ? `${ACCENT}18` : "transparent", border: "none", cursor: "pointer", borderLeft: isPageSettings ? `2px solid ${ACCENT}` : "2px solid transparent" }}
            >
              <Settings2 className="w-4 h-4 flex-shrink-0" style={{ color: isPageSettings ? ACCENT : "rgba(255,255,255,0.35)" }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm" style={{ color: isPageSettings ? "#fff" : "rgba(255,255,255,0.55)", fontWeight: isPageSettings ? 600 : 400 }}>Page Settings</p>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>/faq page header</p>
              </div>
            </button>

            <div className="mt-1">
              <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em", padding: "2px 10px 6px", textTransform: "uppercase" }}>Categories</p>
              {data.categories.map(cat => {
                const isActive = typeof view === "object" && view.catId === cat.id;
                return (
                  <div key={cat.id} className="group flex items-center gap-1 mb-0.5">
                    <button
                      onClick={() => setView({ catId: cat.id })}
                      className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-lg text-left transition-all"
                      style={{ background: isActive ? `${ACCENT}18` : "transparent", border: "none", cursor: "pointer", borderLeft: isActive ? `2px solid ${ACCENT}` : "2px solid transparent", minWidth: 0 }}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate" style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.55)", fontWeight: isActive ? 600 : 400 }}>{cat.label}</p>
                      </div>
                      <CategoryBadge count={cat.items.length} />
                    </button>
                    <button
                      onClick={() => removeCategory(cat.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md flex-shrink-0"
                      style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,80,80,0.5)" }}
                      title="Remove category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={addCategory}
                style={{ width: "100%", padding: "8px 12px", marginTop: 4, background: "transparent", border: `1.5px dashed ${ACCENT}25`, borderRadius: 10, color: `${ACCENT}80`, cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}
              >
                <Plus className="w-3.5 h-3.5" /> New Category
              </button>
            </div>
          </div>
        </div>

        {/* Main editor panel */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {isPageSettings && (
                <motion.div key="page" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.15 }}>
                  <PageSettingsPanel data={data} onChange={update} />
                </motion.div>
              )}
              {activeCat && (
                <motion.div key={activeCat.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.15 }}>
                  <CategoryPanel cat={activeCat} onUpdate={updated => updateCategory(activeCat.id, updated)} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <SaveBar onSave={handleSave} onReset={handleReset} dirty={dirty} saved={saved} />
        </div>

      </div>
    </AdminLayout>
  );
}
