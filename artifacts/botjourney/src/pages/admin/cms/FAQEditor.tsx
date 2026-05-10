import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, SelectField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type FAQContent, type FAQCategory, type FAQQandA } from "@/lib/contentStore";

type FlatItem = { id: string; category: string; question: string; answer: string };

const CATEGORY_OPTIONS = [
  { label: "General", value: "General" },
  { label: "Services & Process", value: "Services & Process" },
  { label: "Agentic AI & Technology", value: "Agentic AI & Technology" },
  { label: "Industry Consulting", value: "Industry Consulting" },
  { label: "Pricing & Engagement", value: "Pricing & Engagement" },
  { label: "Support & Maintenance", value: "Support & Maintenance" },
];

function flattenItems(data: FAQContent): FlatItem[] {
  return data.categories.flatMap(cat =>
    cat.items.map(item => ({ id: item.id, category: cat.label, question: item.question, answer: item.answer }))
  );
}

function rebuildCategories(items: FlatItem[], originalCats: FAQCategory[]): FAQCategory[] {
  const catMeta = new Map<string, Pick<FAQCategory, "id" | "key">>();
  for (const cat of originalCats) {
    catMeta.set(cat.label, { id: cat.id, key: cat.key });
  }

  const grouped = new Map<string, FAQQandA[]>();
  for (const item of items) {
    if (!grouped.has(item.category)) grouped.set(item.category, []);
    grouped.get(item.category)!.push({ id: item.id, question: item.question, answer: item.answer });
  }

  const result: FAQCategory[] = [];
  for (const [label, qas] of grouped) {
    const meta = catMeta.get(label) ?? { id: generateId(), key: label.toLowerCase().replace(/\s+/g, "_") };
    result.push({ id: meta.id, key: meta.key, label, items: qas });
  }
  return result;
}

export default function FAQEditor() {
  const [data, setData] = useState<FAQContent>(() => contentStore.get("faq"));
  const [items, setItems] = useState<FlatItem[]>(() => flattenItems(contentStore.get("faq")));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const updateData = (patch: Partial<FAQContent>) => {
    setData(d => ({ ...d, ...patch }));
    setDirty(true);
    setSaved(false);
  };

  const updateItems = (next: FlatItem[]) => {
    setItems(next);
    setDirty(true);
    setSaved(false);
  };

  const handleSave = () => {
    const merged: FAQContent = { ...data, categories: rebuildCategories(items, data.categories) };
    contentStore.save("faq", merged);
    setData(merged);
    setDirty(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    const fresh = contentStore.reset("faq");
    setData(fresh);
    setItems(flattenItems(fresh));
    setDirty(false);
    setSaved(false);
  };

  const addItem = () => updateItems([
    ...items,
    { id: generateId(), category: "General", question: "New Question", answer: "" },
  ]);
  const removeItem = (id: string) => updateItems(items.filter(i => i.id !== id));
  const updateItem = (id: string, updated: FlatItem) => updateItems(items.map(i => i.id === id ? updated : i));

  const total = items.length;
  const catCounts = items.reduce<Record<string, number>>((acc, i) => {
    acc[i.category] = (acc[i.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <AdminLayout
      title="FAQ"
      actions={
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
          {total} question{total !== 1 ? "s" : ""} · {Object.keys(catCounts).length} categories
        </span>
      }
    >
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">

          <SectionBox title="/faq Page Header" description="The title and subtitle shown on the dedicated FAQ page.">
            <TextField label="Page Title" value={data.pageTitle} onChange={v => updateData({ pageTitle: v })} />
            <TextareaField label="Page Subtitle" value={data.pageSubtitle} onChange={v => updateData({ pageSubtitle: v })} rows={2} />
            <TextField label="Search Placeholder" value={data.searchPlaceholder} onChange={v => updateData({ searchPlaceholder: v })} hint="Placeholder text inside the search bar" />
          </SectionBox>

          <SectionBox title="Questions" description="All FAQ questions across every category. Use the Category field to organise them.">
            <ArrayEditor
              items={items}
              onAdd={addItem}
              onRemove={removeItem}
              onUpdate={updateItem}
              addLabel="Add Question"
              renderItem={(item, upd) => (
                <>
                  <SelectField
                    label="Category"
                    value={item.category}
                    onChange={v => upd({ ...item, category: v })}
                    options={CATEGORY_OPTIONS}
                  />
                  <TextField
                    label="Question"
                    value={item.question}
                    onChange={v => upd({ ...item, question: v })}
                    placeholder="Type the question here…"
                  />
                  <TextareaField
                    label="Answer"
                    value={item.answer}
                    onChange={v => upd({ ...item, answer: v })}
                    rows={4}
                    placeholder="Type the answer here…"
                  />
                </>
              )}
            />
          </SectionBox>

        </div>
        <SaveBar onSave={handleSave} onReset={handleReset} dirty={dirty} saved={saved} />
      </div>
    </AdminLayout>
  );
}
