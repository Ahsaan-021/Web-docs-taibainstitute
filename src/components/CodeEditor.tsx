"use client";

import { useState, useCallback } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { oneDark } from "@codemirror/theme-one-dark";
import { useTheme } from "next-themes";
import { Play } from "lucide-react";

interface CodeEditorProps {
  initialCode: string;
  language?: "html" | "css";
}

export function CodeEditor({ initialCode, language = "html" }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [showPreview, setShowPreview] = useState(false);
  const { theme } = useTheme();

  const extensions = language === "css" ? [css()] : [html()];

  const handlePreview = useCallback(() => {
    setShowPreview(true);
  }, []);

  return (
    <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
      <div className="flex items-center justify-between px-4 py-2" style={{ backgroundColor: "var(--color-surface-secondary)", borderColor: "var(--color-border)" }}>
        <span className="text-xs font-medium" style={{ color: "var(--color-text-tertiary)" }}>
          {language === "html" ? "HTML" : "CSS"}
        </span>
        <button
          onClick={handlePreview}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 hover:opacity-90"
          style={{
            backgroundColor: "var(--color-brand-500)",
            color: "white",
          }}
        >
          <Play className="h-3 w-3" />
          Run
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: "var(--color-border)" }}>
        <div className="h-64 overflow-auto">
          <CodeMirror
            value={code}
            onChange={(val) => setCode(val)}
            extensions={extensions}
            theme={theme === "dark" ? oneDark : undefined}
            basicSetup={{
              lineNumbers: true,
              foldGutter: true,
              highlightActiveLine: true,
            }}
            style={{ height: "100%" }}
          />
        </div>

        <div className="h-64 preview-frame">
          {showPreview ? (
            <iframe
              srcDoc={
                language === "html"
                  ? code
                  : `<!DOCTYPE html><html><head><style>body{background:#fff;color:#1e293b;font-family:sans-serif;padding:16px;margin:0}${code}</style></head><body><div class="demo-box">Hello from CSS!</div></body></html>`
              }
              className="h-full w-full border-0"
              title="Preview"
              sandbox="allow-scripts"
              style={{ backgroundColor: "#ffffff" }}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-sm" style={{ color: "var(--color-text-tertiary)" }}>
              Click &quot;Run&quot; to preview
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
