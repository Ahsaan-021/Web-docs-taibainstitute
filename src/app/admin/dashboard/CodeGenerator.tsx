"use client";

import { useState, useEffect } from "react";
import { Copy, Check, RefreshCw, Trash2, Clock, User } from "lucide-react";

interface AccessCode {
  id: string;
  code: string;
  studentName: string | null;
  ipAddress: string | null;
  used: boolean;
  usedAt: string | null;
  usedByIp: string | null;
  expiresAt: string;
  createdAt: string;
}

export function CodeGenerator() {
  const [codes, setCodes] = useState<AccessCode[]>([]);
  const [newCode, setNewCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [expiryHours, setExpiryHours] = useState(24);

  const fetchCodes = async () => {
    try {
      const res = await fetch("/api/admin/codes");
      if (res.ok) setCodes(await res.json());
    } catch {}
  };

  useEffect(() => { fetchCodes(); }, []);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/generate-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName: studentName || undefined, expiresInHours: expiryHours }),
      });
      if (res.ok) {
        const data = await res.json();
        setNewCode(data.code);
        setStudentName("");
        fetchCodes();
      }
    } catch {}
    setLoading(false);
  };

  const deleteCode = async (id: string) => {
    if (!confirm("Delete this code?")) return;
    try {
      const res = await fetch(`/api/admin/codes/${id}`, { method: "DELETE" });
      if (res.ok) fetchCodes();
    } catch {}
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isExpired = (expiresAt: string) => new Date() > new Date(expiresAt);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>Student Name</label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. Ali Khan"
            className="w-full px-3 py-2 rounded-lg border text-sm"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
          />
        </div>
        <div className="w-32">
          <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>Expires in (hours)</label>
          <input
            type="number"
            value={expiryHours}
            onChange={(e) => setExpiryHours(Number(e.target.value))}
            min={1}
            max={720}
            className="w-full px-3 py-2 rounded-lg border text-sm"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
          />
        </div>
        <button
          onClick={generate}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50 hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Generate Code
        </button>
      </div>

      {newCode && (
        <div
          className="rounded-lg border p-4 flex items-center justify-between"
          style={{ borderColor: "var(--color-brand-200)", backgroundColor: "var(--color-brand-50)" }}
        >
          <div>
            <div className="text-xs font-medium mb-1" style={{ color: "var(--color-text-secondary)" }}>New Code Generated</div>
            <div className="text-2xl font-mono font-bold tracking-widest">{newCode}</div>
          </div>
          <button
            onClick={() => copyCode(newCode)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border hover:opacity-80 transition-opacity"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}

      {codes.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3">Recent Codes</h3>
          <div className="space-y-2">
            {codes.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: c.used ? "var(--color-surface-secondary)" : "var(--color-surface)",
                  opacity: c.used ? 0.6 : 1,
                }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono font-semibold tracking-wider shrink-0">{c.code}</span>
                  <div className="flex items-center gap-3 text-xs truncate" style={{ color: "var(--color-text-tertiary)" }}>
                    {c.studentName && (
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {c.studentName}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {isExpired(c.expiresAt) ? "Expired" : `${Math.round((new Date(c.expiresAt).getTime() - Date.now()) / 3600000)}h left`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {c.used ? (
                    <span className="text-xs text-red-500">Used{c.usedByIp ? ` (${c.usedByIp})` : ""}</span>
                  ) : isExpired(c.expiresAt) ? (
                    <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>Expired</span>
                  ) : (
                    <span className="text-xs text-green-600">Active</span>
                  )}
                  <button onClick={() => copyCode(c.code)} className="hover:opacity-70 p-1">
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => deleteCode(c.id)} className="hover:opacity-70 p-1 text-red-500">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
