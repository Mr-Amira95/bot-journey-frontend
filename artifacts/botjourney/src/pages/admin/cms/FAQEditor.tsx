import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, SelectField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type FAQContent, type FAQItem } from "@/lib/contentStore";

const CATEGORIES = ["Services", "Technical", "Pricing", "Support", "General"];

export default function FAQEditor() {
  const [data, setData] = useState<FAQContent>(() => contentStore.get("faq"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<FAQContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("faq", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("faq")); setDirty(false); setSaved(false); };

  const addItem = () => update({ items: [...data.items, { id: generateId(), category: "General", question: "New Question", answer: "" }] });
  const removeItem = (id: string) => update({ items: data.items.filter(i => i.id !== id) });
  const updateItem = (id: string, item: FAQItem) => update({ items: data.items.map(x => x.id === id ? item : x) });

  return (
    <AdminLayout title="FAQ Section" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → FAQ</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Section Header">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} />
            <TextField label="Section Title" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Section Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="FAQ Items" description="Questions and answers shown in the accordion.">
            <ArrayEditor
              items={data.items}
              onAdd={addItem}
              onRemove={removeItem}
              onUpdate={updateItem}
              addLabel="Add Question"
              renderItem={(item, upd) => (
                <>
                  <FieldRow>
                    <SelectField
                      label="Category"
                      value={item.category}
                      onChange={v => upd({ ...item, category: v })}
                      options={CATEGORIES.map(c => ({ label: c, value: c }))}
                    />
                  </FieldRow>
                  <TextField label="Question" value={item.question} onChange={v => upd({ ...item, question: v })} />
                  <TextareaField label="Answer" value={item.answer} onChange={v => upd({ ...item, answer: v })} rows={3} />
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
