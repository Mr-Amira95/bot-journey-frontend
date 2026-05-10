import { useState } from "react";
import { AdminLayout, SaveBar } from "../Layout";
import { SectionBox, FieldRow, TextField, TextareaField, ToggleField, SelectField, ArrayEditor } from "@/components/admin/Fields";
import { contentStore, generateId, type BlogContent, type BlogPost } from "@/lib/contentStore";

const CATEGORIES = ["Databricks", "Data Engineering", "Engineering", "AI & ML", "Case Study", "Announcement"];

export default function BlogEditor() {
  const [data, setData] = useState<BlogContent>(() => contentStore.get("blog"));
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<BlogContent>) => { setData(d => ({ ...d, ...patch })); setDirty(true); setSaved(false); };
  const handleSave = () => { contentStore.save("blog", data); setDirty(false); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const handleReset = () => { setData(contentStore.reset("blog")); setDirty(false); setSaved(false); };

  const addPost = () => update({
    posts: [...data.posts, {
      id: generateId(), title: "New Post", slug: "new-post", category: "Databricks",
      readTime: "5 min read", excerpt: "", publishedAt: new Date().toISOString().split("T")[0], published: false,
    }],
  });
  const removePost = (id: string) => update({ posts: data.posts.filter(p => p.id !== id) });
  const updatePost = (id: string, p: BlogPost) => update({ posts: data.posts.map(x => x.id === id ? p : x) });

  const published = data.posts.filter(p => p.published).length;
  const drafts = data.posts.length - published;

  return (
    <AdminLayout
      title="Blog Posts"
      actions={
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{published} published · {drafts} drafts</span>
        </div>
      }
    >
      <div className="flex flex-col" style={{ minHeight: "calc(100vh - 65px)" }}>
        <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-2">
          <SectionBox title="Blog Page Header" description="The heading shown on the /blog page.">
            <TextField label="Page Title" value={data.title} onChange={v => update({ title: v })} />
            <TextareaField label="Page Subtitle" value={data.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
          </SectionBox>

          <SectionBox title="Articles" description="Each published article shown on the blog page.">
            <ArrayEditor
              items={data.posts}
              onAdd={addPost}
              onRemove={removePost}
              onUpdate={updatePost}
              addLabel="New Post"
              renderItem={(post, upd) => (
                <>
                  <ToggleField label="Published" value={post.published} onChange={v => upd({ ...post, published: v })} hint={post.published ? "Visible on the blog page" : "Draft — hidden from visitors"} />
                  <TextField label="Title" value={post.title} onChange={v => upd({ ...post, title: v })} />
                  <FieldRow>
                    <TextField label="URL Slug" value={post.slug} onChange={v => upd({ ...post, slug: v })} hint="/blog/[slug]" />
                    <SelectField label="Category" value={post.category} onChange={v => upd({ ...post, category: v })} options={CATEGORIES.map(c => ({ label: c, value: c }))} />
                  </FieldRow>
                  <FieldRow>
                    <TextField label="Read Time" value={post.readTime} onChange={v => upd({ ...post, readTime: v })} placeholder="6 min read" />
                    <TextField label="Published Date" value={post.publishedAt} onChange={v => upd({ ...post, publishedAt: v })} placeholder="2025-01-15" />
                  </FieldRow>
                  <TextareaField label="Excerpt" value={post.excerpt} onChange={v => upd({ ...post, excerpt: v })} rows={3} hint="Short summary shown on the blog listing page" />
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
