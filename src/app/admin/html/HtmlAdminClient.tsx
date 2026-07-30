"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, ChevronDown, ChevronUp, Image, Film } from "lucide-react";
import { createHtmlTag, updateHtmlTag, deleteHtmlTag, uploadMedia } from "@/lib/actions";
import { getEmbedUrl, isVimeoUrl } from "@/lib/video";
import { ExternalLink } from "lucide-react";

interface HtmlTag {
  id: string;
  name: string;
  description: string;
  codeExample: string | null;
  category: string;
  order: number;
  published: boolean;
  imageUrl: string | null;
  videoUrl: string | null;
  showInHeader: boolean;
}

export function HtmlAdminClient({ tags }: { tags: HtmlTag[] }) {
  const [editing, setEditing] = useState<HtmlTag | null>(null);
  const [creating, setCreating] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const defaultForm = {
    name: "",
    description: "",
    codeExample: "",
    category: "basic",
    order: tags.length + 1,
    published: true,
    imageUrl: "",
    videoUrl: "",
    showInHeader: false,
  };

  const [form, setForm] = useState(defaultForm);

  const handleCreate = async () => {
    await createHtmlTag(form);
    setCreating(false);
    setForm(defaultForm);
  };

  const handleUpdate = async () => {
    if (!editing) return;
    await updateHtmlTag(editing.id, form);
    setEditing(null);
    setForm(defaultForm);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this tag?")) {
      await deleteHtmlTag(id);
    }
  };

  const startEdit = (tag: HtmlTag) => {
    setEditing(tag);
    setForm({
      name: tag.name,
      description: tag.description,
      codeExample: tag.codeExample || "",
      category: tag.category,
      order: tag.order,
      published: tag.published,
      imageUrl: tag.imageUrl || "",
      videoUrl: tag.videoUrl || "",
      showInHeader: tag.showInHeader || false,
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

  const categories = ["basic", "document", "metadata", "text", "media", "structure", "forms", "tables", "semantic", "non-semantic", "comments", "icons"];

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">HTML Tags</h1>
        <button
          onClick={() => { setCreating(true); setEditing(null); setForm({ ...defaultForm, order: tags.length + 1 }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <Plus className="h-4 w-4" />
          Add Tag
        </button>
      </div>

      {(creating || editing) && (
        <div className="rounded-xl border p-6 mb-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          <h2 className="font-semibold mb-4">{creating ? "Create Tag" : "Edit Tag"}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Tag Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Code Example</label>
              <textarea
                value={form.codeExample}
                onChange={(e) => setForm({ ...form, codeExample: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 rounded-lg border text-sm font-mono"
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
                <label className="block text-sm font-medium mb-1">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                />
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
        {tags.map((tag) => (
          <div key={tag.id} className="border-b last:border-b-0" style={{ borderColor: "var(--color-border)" }}>
            <button
              onClick={() => setExpanded(expanded === tag.id ? null : tag.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-medium">{tag.name}</span>
                {!tag.published && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-tertiary)" }}>Hidden</span>
                )}
                {tag.showInHeader && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-brand-100)", color: "var(--color-brand-600)" }}>Header</span>
                )}
                <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{tag.category}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); startEdit(tag); }}
                  className="p-1 rounded transition-colors"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(tag.id); }}
                  className="p-1 rounded transition-colors"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                {expanded === tag.id ? <ChevronUp className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} /> : <ChevronDown className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />}
              </div>
            </button>
            {expanded === tag.id && (
              <div className="px-4 pb-3 space-y-2">
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{tag.description}</p>
                {tag.imageUrl && (
                  <img src={tag.imageUrl} alt={tag.name} className="max-h-48 rounded" />
                )}
                {tag.videoUrl && (
                  <div className="aspect-video w-full rounded overflow-hidden">
                    <iframe
                      src={getEmbedUrl(tag.videoUrl)}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
                {tag.videoUrl && isVimeoUrl(tag.videoUrl) && (
                  <a href={tag.videoUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-1.5 text-xs font-medium transition-colors hover:opacity-80 rounded"
                    style={{ backgroundColor: "var(--color-brand-500)", color: "#fff" }}>
                    <ExternalLink className="h-3 w-3" />
                    Watch on Vimeo
                  </a>
                )}
                {tag.codeExample && (
                  <pre className="text-xs p-3 rounded overflow-x-auto" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-primary)" }}>
                    <code>{tag.codeExample}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}