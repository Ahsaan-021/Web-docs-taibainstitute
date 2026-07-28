"use client";

import { useState, useRef } from "react";
import { Upload, Trash2, Copy } from "lucide-react";
import { uploadMedia, deleteMedia } from "@/lib/actions";

interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  createdAt: string;
}

export function MediaAdminClient({ media }: { media: MediaItem[] }) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      await uploadMedia(formData);
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      console.error(err);
    }
    setUploading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this file?")) {
      await deleteMedia(id);
    }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
  };

  return (
    <div className="flex-1 p-8">
      <h1 className="text-2xl font-bold mb-6">Media</h1>

      <form
        onSubmit={handleUpload}
        className="rounded-xl border p-6 mb-6"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}
      >
        <div className="flex items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            required
            className="text-sm"
            style={{ color: "var(--color-text-primary)" }}
          />
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white transition-opacity disabled:opacity-50"
            style={{ backgroundColor: "var(--color-brand-500)" }}
          >
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </form>

      {media.length === 0 ? (
        <p style={{ color: "var(--color-text-tertiary)" }}>No media uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {media.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border overflow-hidden group"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative">
                {item.mimeType.startsWith("image/") ? (
                  <img src={item.url} alt={item.filename} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                    {item.mimeType}
                  </div>
                )}
              </div>
              <div className="p-2">
                <p className="text-xs truncate" style={{ color: "var(--color-text-primary)" }}>{item.filename}</p>
                {item.mimeType === "image/gif" && <span className="text-xs font-bold text-green-600">GIF</span>}
                <div className="flex gap-1 mt-1">
                  <button
                    onClick={() => copyUrl(item.url)}
                    className="p-1 rounded text-xs transition-colors"
                    style={{ color: "var(--color-text-tertiary)" }}
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1 rounded text-xs transition-colors"
                    style={{ color: "var(--color-text-tertiary)" }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
