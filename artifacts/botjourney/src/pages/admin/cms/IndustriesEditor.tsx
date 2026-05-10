import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, TagsField, ColorField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type IndustriesContent, type Industry } from "@/lib/contentStore";

export default function IndustriesEditor() {
  const [data, setData] = useState<IndustriesContent>(() => contentStore.get("industries"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<IndustriesContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("industries", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("industries")); setDirty(false); setSaved(false); };

  const addIndustry = () => update({ items: [...data.items, { id: generateId(), name: "New Industry", tagline: "", description: "", capabilities: [], color: "#E26B3D" }] });
  const removeIndustry = (id: string) => update({ items: data.items.filter(i => i.id !== id) });
  const updateIndustry = (id: string, ind: Industry) => update({ items: data.items.map(x => x.id === id ? ind : x) });

  return (
    <AdminLayout title="Industries Section" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → Industries</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Section Header">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} />
            <TextField label="Section Title" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Section Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="Industry Verticals" description="Each industry card shown in the section.">
            <ArrayEditor
              items={data.items}
              onAdd={addIndustry}
              onRemove={removeIndustry}
              onUpdate={updateIndustry}
              addLabel="Add Industry"
              renderItem={(ind, upd) => (
                <>
                  <FieldRow>
                    <TextField label="Industry Name" value={ind.name} onChange={v => upd({ ...ind, name: v })} />
                    <TextField label="Tagline" value={ind.tagline} onChange={v => upd({ ...ind, tagline: v })} />
                  </FieldRow>
                  <TextareaField label="Description" value={ind.description} onChange={v => upd({ ...ind, description: v })} rows={2} />
                  <TagsField label="Key Capabilities" value={ind.capabilities} onChange={v => upd({ ...ind, capabilities: v })} hint="Press Enter to add a capability" />
                  <ColorField label="Accent Colour" value={ind.color} onChange={v => upd({ ...ind, color: v })} />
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
