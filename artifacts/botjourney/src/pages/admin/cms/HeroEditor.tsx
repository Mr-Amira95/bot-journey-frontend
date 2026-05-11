import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField } from "@/components/admin/Fields";
import { contentStore, type HeroContent } from "@/lib/contentStore";

export default function HeroEditor() {
  const [data, setData] = useState<HeroContent>(() => contentStore.get("hero"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<HeroContent>) => {
    setData(d => ({ ...d, ...patch }));
    setDirty(true);
    setSaved(false);
  };

  const handleSave = () => {
    contentStore.save("hero", data);
    setDirty(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    const d = contentStore.reset("hero");
    setData(d);
    setDirty(false);
    setSaved(false);
  };

  return (
    <AdminLayout
      title="Hero Section"
      actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Homepage → Hero</span>}
    >
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Badge & Headline" description="The top badge and main headline displayed in the hero.">
            <TextField label="Badge Text" value={data.badge} onChange={v => update({ badge: v })} placeholder="Certified Databricks Partner — MENA" />
            <TextareaField label="Headline" value={data.headline} onChange={v => update({ headline: v })} rows={2} placeholder="Turn Your Data into Decisions" hint="The main heading displayed prominently in the hero section" />
            <TextareaField label="Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={3} placeholder="BotJourney builds enterprise-grade AI dashboards…" />
          </SectionBox>

          <SectionBox title="Call-to-Action Button" description="Primary CTA button shown in the hero.">
            <FieldRow>
              <TextField label="Button Label" value={data.cta1Label} onChange={v => update({ cta1Label: v })} placeholder="Book a Free Demo" />
              <TextField label="Button URL" value={data.cta1Url} onChange={v => update({ cta1Url: v })} placeholder="#contact" />
            </FieldRow>
          </SectionBox>

          <SectionBox title="Dashboard KPI Preview" description="The three live metrics shown in the animated dashboard card.">
            <FieldRow>
              <TextField label="KPI 1 Value" value={data.kpi1Value} onChange={v => update({ kpi1Value: v })} placeholder="+23%" />
              <TextField label="KPI 1 Label" value={data.kpi1Label} onChange={v => update({ kpi1Label: v })} placeholder="Revenue" />
            </FieldRow>
            <FieldRow>
              <TextField label="KPI 2 Value" value={data.kpi2Value} onChange={v => update({ kpi2Value: v })} placeholder="94.2%" />
              <TextField label="KPI 2 Label" value={data.kpi2Label} onChange={v => update({ kpi2Label: v })} placeholder="Efficiency" />
            </FieldRow>
            <FieldRow>
              <TextField label="KPI 3 Value" value={data.kpi3Value} onChange={v => update({ kpi3Value: v })} placeholder="47" />
              <TextField label="KPI 3 Label" value={data.kpi3Label} onChange={v => update({ kpi3Label: v })} placeholder="Data Sources" />
            </FieldRow>
          </SectionBox>
        </div>
        <SaveBar onSave={handleSave} onReset={handleReset} dirty={dirty} saved={saved} />
      </div>
    </AdminLayout>
  );
}
