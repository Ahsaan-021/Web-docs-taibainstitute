"use client";

import { useEffect, useMemo, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { oneDark } from "@codemirror/theme-one-dark";
import { useTheme } from "next-themes";
import { Play, RotateCcw } from "lucide-react";

interface CodeEditorProps {
  initialCode: string;
  language?: "html" | "css";
}

const BASE_STYLE =
  "body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.5;color:#0f172a;background:#ffffff;padding:16px;margin:0}";

// Boxes that CSS examples can act on (so selectors like p, a, .box, #id all show an effect).
const AUTO_STYLE =
  "[data-auto]{outline:1px dashed #94a3b8;outline-offset:2px;padding:8px;margin:8px 0}" +
  ".auto-item{background:#e0e7ff;border-radius:6px;padding:12px 16px;min-width:48px;text-align:center}";

function stripComments(code: string) {
  return code.replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Builds sample HTML for a CSS example by looking at the selectors it uses. */
function sampleMarkupFor(cssCode: string) {
  const clean = stripComments(cssCode);
  const blocks = [...clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  const classes = new Map<string, boolean>(); // class -> needs children (flex/grid)
  const ids = new Set<string>();

  for (const [, selectors, body] of blocks) {
    const isLayout = /display\s*:\s*(inline-)?(flex|grid)/i.test(body);
    for (const m of selectors.matchAll(/\.([a-zA-Z_][\w-]*)/g)) {
      classes.set(m[1], (classes.get(m[1]) ?? false) || isLayout);
    }
    for (const m of selectors.matchAll(/#([a-zA-Z_][\w-]*)/g)) ids.add(m[1]);
  }

  const parts: string[] = [
    "<h1>Heading 1</h1>",
    "<h2>Heading 2</h2>",
    "<p>This is a paragraph with a <a href=\"#\">link</a> and some <strong>bold</strong> text.</p>",
    "<ul><li>First item</li><li>Second item</li><li>Third item</li></ul>",
    "<button>Button</button>",
  ];

  for (const [name, layout] of classes) {
    if (layout) {
      parts.push(
        `<div class="${name}" data-auto><div class="auto-item">1</div><div class="auto-item">2</div><div class="auto-item">3</div></div>`
      );
    } else {
      parts.push(`<div class="${name}" data-auto>.${name}</div>`);
    }
  }
  for (const id of ids) parts.push(`<div id="${id}" data-auto>#${id}</div>`);

  return parts.join("\n");
}

function buildDocument(language: "html" | "css", code: string, markup: string) {
  if (language === "html") {
    if (/<!doctype|<html[\s>]/i.test(code)) return code;
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${BASE_STYLE}</style></head><body>${code}</body></html>`;
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${BASE_STYLE}${AUTO_STYLE}</style><style>${code}</style></head><body>${markup}</body></html>`;
}

export function CodeEditor({ initialCode, language = "html" }: CodeEditorProps) {
  const { resolvedTheme } = useTheme();
  const initialMarkup = useMemo(
    () => (language === "css" ? sampleMarkupFor(initialCode) : ""),
    [initialCode, language]
  );

  const [code, setCode] = useState(initialCode);
  const [markup, setMarkup] = useState(initialMarkup);
  const [tab, setTab] = useState<"main" | "markup">("main");
  const [doc, setDoc] = useState(() => buildDocument(language, initialCode, initialMarkup));

  // Preview updates shortly after typing stops; "Run" applies it immediately.
  useEffect(() => {
    const t = setTimeout(() => setDoc(buildDocument(language, code, markup)), 350);
    return () => clearTimeout(t);
  }, [code, markup, language]);

  const run = () => setDoc(buildDocument(language, code, markup));
  const reset = () => {
    setCode(initialCode);
    setMarkup(initialMarkup);
    setDoc(buildDocument(language, initialCode, initialMarkup));
  };

  const showMarkupTab = language === "css";
  const editingMarkup = showMarkupTab && tab === "markup";
  const dark = resolvedTheme === "dark";

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
      <div
        className="flex items-center justify-between px-3 py-2 border-b"
        style={{ backgroundColor: "var(--color-surface-secondary)", borderColor: "var(--color-border)" }}
      >
        <div className="flex items-center gap-1">
          {showMarkupTab ? (
            (["main", "markup"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-3 py-1 rounded-md text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: tab === t ? "var(--color-surface)" : "transparent",
                  color: tab === t ? "var(--color-link)" : "var(--color-text-tertiary)",
                  boxShadow: tab === t ? "0 1px 2px rgba(15,23,42,0.12)" : "none",
                }}
              >
                {t === "main" ? "CSS" : "HTML"}
              </button>
            ))
          ) : (
            <span className="px-2 text-xs font-semibold" style={{ color: "var(--color-text-tertiary)" }}>HTML</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium hover:opacity-80"
            style={{ color: "var(--color-text-secondary)" }}
            title="Reset to the original example"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
          <button
            onClick={run}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold text-white transition-all duration-150 hover:opacity-90"
            style={{ backgroundColor: "var(--color-brand-500)" }}
          >
            <Play className="h-3 w-3" />
            Run
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: "var(--color-border)" }}>
        <div className="h-72 overflow-auto">
          <CodeMirror
            key={editingMarkup ? "markup" : "main"}
            value={editingMarkup ? markup : code}
            onChange={(val) => (editingMarkup ? setMarkup(val) : setCode(val))}
            extensions={editingMarkup || language === "html" ? [html()] : [css()]}
            theme={dark ? oneDark : "light"}
            basicSetup={{ lineNumbers: true, foldGutter: true, highlightActiveLine: true }}
            style={{ height: "100%" }}
          />
        </div>

        <div className="h-72 preview-frame">
          <iframe
            srcDoc={doc}
            className="h-full w-full border-0"
            title="Preview"
            sandbox="allow-scripts"
            style={{ backgroundColor: "#ffffff" }}
          />
        </div>
      </div>
    </div>
  );
}
