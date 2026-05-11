import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, TextField, TextareaField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type HowItWorksContent, type Step } from "@/lib/contentStore";

export default function HowItWorksEditor() {
  const [data, setData] = useState<HowItWorksContent>(() => contentStore.get("howItWorks"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<HowItWorksContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("howItWorks", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("howItWorks")); setDirty(false); setSaved(false); };

  const addStep = () => update({ steps: [...data.steps, { id: generateId(), icon: "✨", title: "New Step", description: "" }] });
  const removeStep = (id: string) => update({ steps: data.steps.filter(s => s.id !== id) });
  const updateStep = (id: string, s: Step) => update({ steps: data.steps.map(x => x.id === id ? s : x) });
  const reorderSteps = (newSteps: Step[]) => update({ steps: newSteps });

  return (
    <AdminLayout title="How It Works" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → How It Works</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Section Header">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} />
            <TextField label="Section Title" value={data.title} onChange={v => update({ title: v })} />
          </SectionBox>

          <SectionBox title="Process Steps" description="Drag the grip handle to reorder steps. Each step shows as a numbered tile on the homepage.">
            <ArrayEditor
              items={data.steps}
              onAdd={addStep}
              onRemove={removeStep}
              onUpdate={updateStep}
              onReorder={reorderSteps}
              addLabel="Add Step"
              renderItem={(step, upd) => (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    <TextField label="Icon (emoji)" value={step.icon ?? ""} onChange={v => upd({ ...step, icon: v })} placeholder="🔗" hint="Use an emoji or symbol" />
                    <div className="col-span-2">
                      <TextField label="Step Title" value={step.title} onChange={v => upd({ ...step, title: v })} placeholder="Connect" />
                    </div>
                  </div>
                  <TextareaField label="Description" value={step.description} onChange={v => upd({ ...step, description: v })} rows={2} />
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
