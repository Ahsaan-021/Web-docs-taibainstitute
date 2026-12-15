import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { CodeGenerator } from "./CodeGenerator";
import { StudentManager } from "./StudentManager";
import {
  Code2,
  Palette,
  Globe,
  Bot,
  Key,
  Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let htmlCount = 0, cssCount = 0, wpCount = 0;
  try {
    htmlCount = await prisma.htmlTag.count();
    cssCount = await prisma.cssTopic.count();
    wpCount = await prisma.wordPressTopic.count();
  } catch {}

  const stats = [
    { label: "HTML Tags", count: htmlCount, icon: Code2, color: "var(--color-brand-500)" },
    { label: "CSS Topics", count: cssCount, icon: Palette, color: "var(--color-brand-500)" },
    { label: "WordPress Topics", count: wpCount, icon: Globe, color: "var(--color-brand-500)" },
  ];

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border p-6"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
            >
              <stat.icon className="h-8 w-8 mb-3" style={{ color: stat.color }} />
              <div className="text-2xl font-bold">{stat.count}</div>
              <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Key className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
          Code Generator
        </h2>
        <div
          className="rounded-xl border p-6 mb-8"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <CodeGenerator />
        </div>

        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Users className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
          Users (Username &amp; Password)
        </h2>
        <div
          className="rounded-xl border p-6 mb-8"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <StudentManager />
        </div>

        <h2 className="text-xl font-bold mb-4">Course Agent (Groq Free)</h2>
        <div
          className="rounded-xl border p-6"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <Bot className="h-8 w-8 mb-3" style={{ color: "var(--color-brand-500)" }} />
          <div className="space-y-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
            <p><strong>Model:</strong> llama-3.3-70b-versatile (via Groq)</p>
            <p><strong>Rate Limit:</strong> 30 requests per minute</p>
            <p><strong>Daily Limit:</strong> No daily cap</p>
            <p><strong>Tokens:</strong> Completely free, no token limit</p>
            <p><strong>Status:</strong> Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}
