"use client";

import { useEffect, useState } from "react";
import { UserPlus, Trash2, KeyRound, Ban, CheckCircle2, Copy, Check, Search, Wand2 } from "lucide-react";

interface Student {
  id: string;
  username: string;
  displayName: string | null;
  active: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

const inputStyle = {
  borderColor: "var(--color-border)",
  backgroundColor: "var(--color-surface)",
  color: "var(--color-text-primary)",
};

export function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [created, setCreated] = useState<{ username: string; password: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const chars = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const bytes = crypto.getRandomValues(new Uint32Array(10));
    setPassword(Array.from(bytes, (b) => chars[b % chars.length]).join(""));
  };

  const copyCreated = () => {
    if (!created) return;
    navigator.clipboard.writeText(`Username: ${created.username}\nPassword: ${created.password}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const load = async () => {
    try {
      const res = await fetch("/api/admin/students");
      if (res.ok) setStudents(await res.json());
    } catch {}
  };

  useEffect(() => { load(); }, []);

  const addStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setCreated(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, displayName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not add user");
      } else {
        setCreated({ username: data.username, password });
        setMessage("");
        setUsername("");
        setPassword("");
        setDisplayName("");
        load();
      }
    } catch {
      setError("Something went wrong");
    }
    setLoading(false);
  };

  const patch = async (id: string, body: object) => {
    const res = await fetch(`/api/admin/students/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      alert(data.error || "Update failed");
    }
    load();
  };

  const resetPassword = async (s: Student) => {
    const next = prompt(`New password for "${s.username}" (min 6 characters):`);
    if (next) await patch(s.id, { password: next });
  };

  const remove = async (s: Student) => {
    if (!confirm(`Delete user "${s.username}"? This cannot be undone.`)) return;
    await fetch(`/api/admin/students/${s.id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={addStudent} className="flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[160px]">
          <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. ali.khan"
            required
            autoComplete="off"
            className="w-full px-3 py-2 rounded-lg border text-sm"
            style={inputStyle}
          />
        </div>
        <div className="flex-1 min-w-[160px]">
          <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>Password</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="min 6 characters"
              required
              autoComplete="off"
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={generatePassword}
              title="Generate a random password"
              className="shrink-0 px-3 rounded-lg border hover:opacity-80"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
            >
              <Wand2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex-1 min-w-[160px]">
          <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>Name (optional)</label>
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Ali Khan"
            className="w-full px-3 py-2 rounded-lg border text-sm"
            style={inputStyle}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50 hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </form>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {message && <p className="text-sm text-green-600">{message}</p>}

      {created && (
        <div
          className="rounded-lg border p-4 flex items-center justify-between gap-4"
          style={{ borderColor: "var(--color-brand-200)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, var(--color-surface))" }}
        >
          <div className="text-sm min-w-0">
            <div className="text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>
              User added. Copy these now, the password is not shown again.
            </div>
            <div className="font-mono break-all">
              {created.username} <span style={{ color: "var(--color-text-tertiary)" }}>/</span> {created.password}
            </div>
          </div>
          <button
            onClick={copyCreated}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border hover:opacity-80"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}

      {students.length > 5 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm"
            style={inputStyle}
          />
        </div>
      )}

      {students.length > 0 ? (
        <div className="space-y-2">
          {students.filter((s) => `${s.username} ${s.displayName ?? ""}`.toLowerCase().includes(query.trim().toLowerCase())).map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm"
              style={{
                borderColor: "var(--color-border)",
                backgroundColor: s.active ? "var(--color-surface)" : "var(--color-surface-secondary)",
                opacity: s.active ? 1 : 0.65,
              }}
            >
              <div className="min-w-0">
                <span className="font-semibold">{s.username}</span>
                {s.displayName && <span className="ml-2 text-xs" style={{ color: "var(--color-text-tertiary)" }}>{s.displayName}</span>}
                <div className="text-xs mt-0.5" style={{ color: "var(--color-text-tertiary)" }}>
                  {s.lastLoginAt ? `Last login: ${new Date(s.lastLoginAt).toLocaleString()}` : "Never logged in"}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className={`text-xs mr-2 ${s.active ? "text-green-600" : "text-red-500"}`}>
                  {s.active ? "Active" : "Disabled"}
                </span>
                <button title="Reset password" onClick={() => resetPassword(s)} className="hover:opacity-70 p-1.5">
                  <KeyRound className="h-4 w-4" />
                </button>
                <button
                  title={s.active ? "Disable user" : "Enable user"}
                  onClick={() => patch(s.id, { active: !s.active })}
                  className="hover:opacity-70 p-1.5"
                >
                  {s.active ? <Ban className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                </button>
                <button title="Delete user" onClick={() => remove(s)} className="hover:opacity-70 p-1.5 text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>No users yet. Add the first one above.</p>
      )}
    </div>
  );
}
