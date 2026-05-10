import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField } from "@/components/admin/Fields";
import { contentStore, type SiteSettings } from "@/lib/contentStore";

export default function SettingsEditor() {
  const [data, setData] = useState<SiteSettings>(() => contentStore.get("settings"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<SiteSettings>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("settings", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("settings")); setDirty(false); setSaved(false); };

  return (
    <AdminLayout title="Site Settings" actions={<span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Configuration</span>}>
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Brand" description="Core brand identity used across the site.">
            <FieldRow>
              <TextField label="Site Name" value={data.siteName} onChange={v => update({ siteName: v })} placeholder="BotJourney" />
              <TextField label="Tagline" value={data.tagline} onChange={v => update({ tagline: v })} placeholder="Enterprise AI Data Intelligence" />
            </FieldRow>
          </SectionBox>

          <SectionBox title="Contact Information" description="Used in the footer, contact page, and schema markup.">
            <FieldRow>
              <TextField label="Contact Email" value={data.contactEmail} onChange={v => update({ contactEmail: v })} placeholder="hello@botjourney.ai" />
              <TextField label="Phone" value={data.phone} onChange={v => update({ phone: v })} placeholder="+966 xx xxx xxxx" />
            </FieldRow>
            <TextField label="Address" value={data.address} onChange={v => update({ address: v })} placeholder="Riyadh, Saudi Arabia" />
          </SectionBox>

          <SectionBox title="Social & Booking Links" description="External links used in the footer and CTA sections.">
            <TextField label="LinkedIn URL" value={data.linkedIn} onChange={v => update({ linkedIn: v })} placeholder="https://linkedin.com/company/botjourney" />
            <TextField label="Twitter / X URL" value={data.twitter} onChange={v => update({ twitter: v })} placeholder="https://twitter.com/botjourney" />
            <TextField label="Calendly / Booking URL" value={data.calendlyUrl} onChange={v => update({ calendlyUrl: v })} placeholder="https://calendly.com/botjourney" hint="Used for 'Book a Demo' buttons" />
          </SectionBox>
        </div>
        <SaveBar onSave={handleSave} onReset={handleReset} dirty={dirty} saved={saved} />
      </div>
    </AdminLayout>
  );
}
