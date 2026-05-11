import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField } from "@/components/admin/Fields";
import { contentStore, type CTAContent } from "@/lib/contentStore";

export default function CTAEditor() {
  const [data, setData] = useState<CTAContent>(() => contentStore.get("cta"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<CTAContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("cta", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("cta")); setDirty(false); setSaved(false); };

  return (
    <AdminLayout title="CTA Section" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → CTA</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Section Content" description="The final call-to-action at the bottom of the homepage.">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} hint="Small pill text above the headline" />
            <TextField label="Headline" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="Buttons" description="Primary and secondary call-to-action buttons.">
            <FieldRow>
              <TextField label="Primary Button Label" value={data.button1Label} onChange={v => update({ button1Label: v })} placeholder="Book a Free Demo" />
              <TextField label="Primary Button URL" value={data.button1Url} onChange={v => update({ button1Url: v })} placeholder="#contact" />
            </FieldRow>
            <FieldRow>
              <TextField label="Secondary Button Label" value={data.button2Label} onChange={v => update({ button2Label: v })} placeholder="View Case Studies" />
              <TextField label="Secondary Button URL" value={data.button2Url} onChange={v => update({ button2Url: v })} placeholder="/projects" />
            </FieldRow>
          </SectionBox>
        </div>
        <SaveBar onSave={handleSave} onReset={handleReset} dirty={dirty} saved={saved} />
      </div>
    </AdminLayout>
  );
}
