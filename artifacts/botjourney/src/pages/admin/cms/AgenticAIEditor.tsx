import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, TextField, TextareaField, TagsField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type AgenticAIContent, type UseCase, type WorkflowStep } from "@/lib/contentStore";

export default function AgenticAIEditor() {
  const [data, setData] = useState<AgenticAIContent>(() => contentStore.get("agenticAI"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<AgenticAIContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("agenticAI", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("agenticAI")); setDirty(false); setSaved(false); };

  const addUseCase = () => update({ useCases: [...data.useCases, { id: generateId(), title: "New Agent", description: "", tags: [] }] });
  const removeUseCase = (id: string) => update({ useCases: data.useCases.filter(u => u.id !== id) });
  const updateUseCase = (id: string, u: UseCase) => update({ useCases: data.useCases.map(x => x.id === id ? u : x) });

  const addWorkflowStep = () => update({ workflowSteps: [...data.workflowSteps, { id: generateId(), label: "New Step", sublabel: "" }] });
  const removeWorkflowStep = (id: string) => update({ workflowSteps: data.workflowSteps.filter(w => w.id !== id) });
  const updateWorkflowStep = (id: string, w: WorkflowStep) => update({ workflowSteps: data.workflowSteps.map(x => x.id === id ? w : x) });

  return (
    <AdminLayout title="Agentic AI Section" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → Agentic AI</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Section Header">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} />
            <TextField label="Section Title" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Section Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="Agent Use Cases" description="The agent cards shown in this section.">
            <ArrayEditor
              items={data.useCases}
              onAdd={addUseCase}
              onRemove={removeUseCase}
              onUpdate={updateUseCase}
              addLabel="Add Use Case"
              renderItem={(uc, upd) => (
                <>
                  <TextField label="Agent Title" value={uc.title} onChange={v => upd({ ...uc, title: v })} />
                  <TextareaField label="Description" value={uc.description} onChange={v => upd({ ...uc, description: v })} rows={2} />
                  <TagsField label="Tags" value={uc.tags} onChange={v => upd({ ...uc, tags: v })} hint="Press Enter to add a tag" />
                </>
              )}
            />
          </SectionBox>

          <SectionBox title="Workflow Diagram Steps" description="The 4-step animated workflow diagram.">
            <ArrayEditor
              items={data.workflowSteps}
              onAdd={addWorkflowStep}
              onRemove={removeWorkflowStep}
              onUpdate={updateWorkflowStep}
              addLabel="Add Workflow Step"
              renderItem={(ws, upd) => (
                <>
                  <TextField label="Step Label" value={ws.label} onChange={v => upd({ ...ws, label: v })} />
                  <TextField label="Step Sublabel" value={ws.sublabel} onChange={v => upd({ ...ws, sublabel: v })} />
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
