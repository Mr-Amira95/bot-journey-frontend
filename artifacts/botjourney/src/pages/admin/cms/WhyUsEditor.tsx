import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, TagsField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type WhyUsContent, type WhyFeature } from "@/lib/contentStore";

export default function WhyUsEditor() {
  const [data, setData] = useState<WhyUsContent>(() => contentStore.get("whyUs"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<WhyUsContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("whyUs", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("whyUs")); setDirty(false); setSaved(false); };

  const addFeature = () => update({ features: [...data.features, { id: generateId(), title: "New Feature", statValue: "0", statSuffix: "×", statLabel: "", bullets: [] }] });
  const removeFeature = (id: string) => update({ features: data.features.filter(f => f.id !== id) });
  const updateFeature = (id: string, f: WhyFeature) => update({ features: data.features.map(x => x.id === id ? f : x) });

  return (
    <AdminLayout title="Why BotJourney Section" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → Why BotJourney</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Section Header">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} />
            <TextField label="Section Title" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Section Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="Feature Cards" description="Each value proposition card with a stat and bullet points.">
            <ArrayEditor
              items={data.features}
              onAdd={addFeature}
              onRemove={removeFeature}
              onUpdate={updateFeature}
              addLabel="Add Feature"
              renderItem={(feat, upd) => (
                <>
                  <TextField label="Card Title" value={feat.title} onChange={v => upd({ ...feat, title: v })} />
                  <FieldRow>
                    <TextField label="Stat Value" value={feat.statValue} onChange={v => upd({ ...feat, statValue: v })} placeholder="3" />
                    <TextField label="Stat Suffix" value={feat.statSuffix} onChange={v => upd({ ...feat, statSuffix: v })} placeholder="×" />
                  </FieldRow>
                  <TextField label="Stat Description" value={feat.statLabel} onChange={v => upd({ ...feat, statLabel: v })} placeholder="Faster than traditional implementations" />
                  <TagsField label="Bullet Points" value={feat.bullets} onChange={v => upd({ ...feat, bullets: v })} hint="Press Enter to add a bullet" />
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
