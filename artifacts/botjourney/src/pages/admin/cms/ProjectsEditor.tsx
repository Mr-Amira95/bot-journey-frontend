import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, ToggleField, ColorField, TagsField, SelectField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type ProjectsContent, type Project } from "@/lib/contentStore";

const INDUSTRIES = [
  "Government & Public Sector", "Banking & Financial Services", "Healthcare",
  "Real Estate & Development", "Retail & FMCG", "Energy & Utilities",
  "Manufacturing", "Education", "Logistics & Supply Chain",
];

export default function ProjectsEditor() {
  const [data, setData] = useState<ProjectsContent>(() => contentStore.get("projects"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<ProjectsContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("projects", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("projects")); setDirty(false); setSaved(false); };

  const addProject = () => update({
    items: [...data.items, {
      id: generateId(), industry: "Government & Public Sector", location: "Riyadh, Saudi Arabia",
      title: "New Project", description: "", outcomeValue: "", outcomeLabel: "",
      features: [], color: "#E26B3D", published: false, mediaUrl: "",
    }],
  });
  const removeProject = (id: string) => update({ items: data.items.filter(p => p.id !== id) });
  const updateProject = (id: string, p: Project) => update({ items: data.items.map(x => x.id === id ? p : x) });

  const published = data.items.filter(p => p.published).length;

  return (
    <AdminLayout
      title="Projects / Case Studies"
      actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{published} of {data.items.length} published</span>}
    >
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Page Header" description="Heading shown on the /projects page.">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} />
            <TextField label="Page Title" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Page Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="Case Studies" description="Each client case study. Cards link to their own detail page at /projects/:id">
            <ArrayEditor
              items={data.items}
              onAdd={addProject}
              onRemove={removeProject}
              onUpdate={updateProject}
              addLabel="Add Case Study"
              renderItem={(proj, upd) => (
                <>
                  <ToggleField label="Published" value={proj.published} onChange={v => upd({ ...proj, published: v })} hint={proj.published ? "Visible on the projects page" : "Hidden from visitors"} />
                  <TextField label="Project Title" value={proj.title} onChange={v => upd({ ...proj, title: v })} />
                  <FieldRow>
                    <SelectField label="Industry" value={proj.industry} onChange={v => upd({ ...proj, industry: v })} options={INDUSTRIES.map(i => ({ label: i, value: i }))} />
                    <TextField label="Location" value={proj.location} onChange={v => upd({ ...proj, location: v })} placeholder="Riyadh, Saudi Arabia" />
                  </FieldRow>
                  <TextareaField label="Description" value={proj.description} onChange={v => upd({ ...proj, description: v })} rows={3} />
                  <FieldRow>
                    <TextField label="Outcome Value" value={proj.outcomeValue} onChange={v => upd({ ...proj, outcomeValue: v })} placeholder="63%" />
                    <TextField label="Outcome Label" value={proj.outcomeLabel} onChange={v => upd({ ...proj, outcomeLabel: v })} placeholder="Faster reporting cycles" />
                  </FieldRow>
                  <TextField label="Media URL" value={proj.mediaUrl ?? ""} onChange={v => upd({ ...proj, mediaUrl: v })} placeholder="https://example.com/image.png" hint="Optional image or screenshot URL shown on the project detail page" />
                  <TagsField label="Key Features" value={proj.features} onChange={v => upd({ ...proj, features: v })} hint="Press Enter to add a feature" />
                  <ColorField label="Accent Colour" value={proj.color} onChange={v => upd({ ...proj, color: v })} />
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
