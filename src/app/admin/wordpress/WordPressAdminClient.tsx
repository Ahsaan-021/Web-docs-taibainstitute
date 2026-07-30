"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { createWordPressTopic, updateWordPressTopic, deleteWordPressTopic, uploadMedia } from "@/lib/actions";
import { getEmbedUrl, isVimeoUrl } from "@/lib/video";
import { ExternalLink } from "lucide-react";

interface WordPressTopic {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  videoUrl: string | null;
  category: string;
  week: string | null;
  order: number;
  published: boolean;
  showInHeader: boolean;
}

export function WordPressAdminClient({ topics }: { topics: WordPressTopic[] }) {
  const [editing, setEditing] = useState<WordPressTopic | null>(null);
  const [creating, setCreating] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const defaultForm = {
    title: "",
    description: "",
    imageUrl: "",
    videoUrl: "",
    category: "setup",
    week: "",
    order: topics.length + 1,
    published: true,
    showInHeader: false,
  };

  const [form, setForm] = useState(defaultForm);

  const handleCreate = async () => {
    await createWordPressTopic({
      title: form.title,
      description: form.description,
      imageUrl: form.imageUrl || undefined,
      videoUrl: form.videoUrl || undefined,
      category: form.category,
      week: form.week || undefined,
      order: form.order,
      published: form.published,
      showInHeader: form.showInHeader,
    });
    setCreating(false);
    setForm(defaultForm);
  };

  const handleUpdate = async () => {
    if (!editing) return;
    await updateWordPressTopic(editing.id, {
      title: form.title,
      description: form.description,
      imageUrl: form.imageUrl || undefined,
      videoUrl: form.videoUrl || undefined,
      category: form.category,
      week: form.week || undefined,
      order: form.order,
      published: form.published,
      showInHeader: form.showInHeader,
    });
    setEditing(null);
    setForm(defaultForm);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure?")) await deleteWordPressTopic(id);
  };

  const startEdit = (topic: WordPressTopic) => {
    setEditing(topic);
    setForm({
      title: topic.title,
      description: topic.description,
      imageUrl: topic.imageUrl || "",
      videoUrl: topic.videoUrl || "",
      category: topic.category,
      week: topic.week || "",
      order: topic.order,
      published: topic.published,
      showInHeader: topic.showInHeader || false,
    });
    setCreating(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const media = await uploadMedia(formData);
      setForm({ ...form, imageUrl: media.url });
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  const categories = ["setup", "elementor-basics", "homepage", "woocommerce", "responsive", "blog", "cpt-acf"];

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">WordPress Topics</h1>
        <button
          onClick={() => { setCreating(true); setEditing(null); setForm({ ...defaultForm, order: topics.length + 1 }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <Plus className="h-4 w-4" />
          Add Topic
        </button>
      </div>

      {(creating || editing) && (
        <div className="rounded-xl border p-6 mb-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          <h2 className="font-semibold mb-4">{creating ? "Create Topic" : "Edit Topic"}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Image Upload (optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploadingImage}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
              {form.imageUrl && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={form.imageUrl} alt="preview" className="h-16 w-auto rounded" />
                  <span className="text-sm" style={{ color: "var(--color-brand-500)" }}>Image uploaded</span>
                  <button onClick={() => setForm({ ...form, imageUrl: "" })} className="px-2 py-0.5 text-xs rounded bg-red-500 text-white">Remove</button>
                </div>
              )}
              {uploadingImage && <span className="text-sm" style={{ color: "var(--color-brand-500)" }}>Uploading...</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Video URL (YouTube or Vimeo) (optional)</label>
              <div className="flex gap-2 items-start">
                <input
                  value={form.videoUrl}
                  onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                  placeholder="https://youtube.com/watch?v=... or https://vimeo.com/..."
                />
                {form.videoUrl && (
                  <button onClick={() => setForm({ ...form, videoUrl: "" })} className="px-2 py-1 text-xs rounded bg-red-500 text-white whitespace-nowrap">Remove</button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Week</label>
                <input
                  value={form.week}
                  onChange={(e) => setForm({ ...form, week: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                  placeholder="Week 1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={form.published ? "published" : "draft"}
                onChange={(e) => setForm({ ...form, published: e.target.value === "published" })}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              >
                  <option value="published">Visible (Show on site)</option>
                  <option value="draft">Hide from frontend</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.showInHeader}
                  onChange={(e) => setForm({ ...form, showInHeader: e.target.checked })}
                  className="rounded"
                  style={{ accentColor: "var(--color-brand-500)" }}
                />
                <span>Show in Header/Navbar</span>
              </label>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={creating ? handleCreate : handleUpdate}
                className="px-4 py-1.5 rounded-md text-sm font-medium text-white"
                style={{ backgroundColor: "var(--color-brand-500)" }}
              >
                {creating ? "Create" : "Update"}
              </button>
              <button
                onClick={() => { setCreating(false); setEditing(null); }}
                className="px-4 py-1.5 rounded-md text-sm font-medium"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border" style={{ borderColor: "var(--color-border)" }}>
        {topics.map((topic) => (
          <div key={topic.id} className="border-b last:border-b-0" style={{ borderColor: "var(--color-border)" }}>
            <button
              onClick={() => setExpanded(expanded === topic.id ? null : topic.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{topic.title}</span>
                {!topic.published && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-tertiary)" }}>Draft</span>
                )}
                {topic.showInHeader && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-brand-100)", color: "var(--color-brand-600)" }}>Header</span>
                )}
                <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{topic.category}</span>
                {topic.week && <span className="text-xs" style={{ color: "var(--color-brand-500)" }}>{topic.week}</span>}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); startEdit(topic); }}
                  className="p-1 rounded transition-colors"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(topic.id); }}
                  className="p-1 rounded transition-colors"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                {expanded === topic.id ? <ChevronUp className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} /> : <ChevronDown className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />}
              </div>
            </button>
            {expanded === topic.id && (
              <div className="px-4 pb-3 space-y-2">
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{topic.description}</p>
                {topic.imageUrl && (
                  <img src={topic.imageUrl} alt={topic.title} className="max-h-48 rounded" />
                )}
                {topic.videoUrl && (
                  <div className="aspect-video w-full rounded overflow-hidden">
                    <iframe
                      src={getEmbedUrl(topic.videoUrl)}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
                {topic.videoUrl && isVimeoUrl(topic.videoUrl) && (
                  <a href={topic.videoUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-1.5 text-xs font-medium transition-colors hover:opacity-80 rounded"
                    style={{ backgroundColor: "var(--color-brand-500)", color: "#fff" }}>
                    <ExternalLink className="h-3 w-3" />
                    Watch on Vimeo
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
