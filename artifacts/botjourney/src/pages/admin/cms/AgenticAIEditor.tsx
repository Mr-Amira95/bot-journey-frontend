import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, TagsField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type AgenticAIContent, type UseCase, type WorkflowStep, type AgentSubPoint, type AIStatistic } from "@/lib/contentStore";

export default function AgenticAIEditor() {
  const [data, setData] = useState<AgenticAIContent>(() => contentStore.get("agenticAI"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<AgenticAIContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("agenticAI", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("agenticAI")); setDirty(false); setSaved(false); };

  const addSubPoint = () => update({ subPoints: [...(data.subPoints ?? []), { id: generateId(), icon: "✨", title: "New Point", description: "" }] });
  const removeSubPoint = (id: string) => update({ subPoints: (data.subPoints ?? []).filter(s => s.id !== id) });
  const updateSubPoint = (id: string, s: AgentSubPoint) => update({ subPoints: (data.subPoints ?? []).map(x => x.id === id ? s : x) });

  const addStatistic = () => update({ statistics: [...(data.statistics ?? []), { id: generateId(), label: "New Metric", value: "0" }] });
  const removeStatistic = (id: string) => update({ statistics: (data.statistics ?? []).filter(s => s.id !== id) });
  const updateStatistic = (id: string, s: AIStatistic) => update({ statistics: (data.statistics ?? []).map(x => x.id === id ? s : x) });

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

          <SectionBox title="Sub-Points" description="Three explanatory points about Agentic AI shown below the main title.">
            <ArrayEditor
              items={data.subPoints ?? []}
              onAdd={addSubPoint}
              onRemove={removeSubPoint}
              onUpdate={updateSubPoint}
              addLabel="Add Sub-Point"
              renderItem={(sp, upd) => (
                <>
                  <FieldRow>
                    <TextField label="Icon (emoji)" value={sp.icon} onChange={v => upd({ ...sp, icon: v })} placeholder="🧠" hint="Use an emoji" />
                    <TextField label="Title" value={sp.title} onChange={v => upd({ ...sp, title: v })} placeholder="What it is" />
                  </FieldRow>
                  <TextareaField label="Description" value={sp.description} onChange={v => upd({ ...sp, description: v })} rows={2} />
                </>
              )}
            />
          </SectionBox>

          <SectionBox title="Statistics" description="Key metrics displayed to reinforce credibility (e.g. 50+ agents deployed).">
            <ArrayEditor
              items={data.statistics ?? []}
              onAdd={addStatistic}
              onRemove={removeStatistic}
              onUpdate={updateStatistic}
              addLabel="Add Statistic"
              renderItem={(stat, upd) => (
                <FieldRow>
                  <TextField label="Value" value={stat.value} onChange={v => upd({ ...stat, value: v })} placeholder="50+" />
                  <TextField label="Label" value={stat.label} onChange={v => upd({ ...stat, label: v })} placeholder="Agents deployed" />
                </FieldRow>
              )}
            />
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
