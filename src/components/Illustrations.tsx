// Self-contained, theme-aware illustrations (no external images, work offline, crisp at any size).

/** Split-screen "write code → see result" scene for the "How You'll Learn" section. */
export function CodeLabIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A code editor on the left and its live preview on the right" className={className}>
      <defs>
        <linearGradient id="cl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4338ca" />
          <stop offset="0.55" stopColor="#5a5ee8" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient id="cl-hero" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a5ee8" />
          <stop offset="1" stopColor="#14b8a6" />
        </linearGradient>
        <filter id="cl-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0b1020" floodOpacity="0.35" />
        </filter>
      </defs>
      <rect width="560" height="380" rx="20" fill="url(#cl-bg)" />
      <g opacity="0.14" stroke="#fff">
        {Array.from({ length: 11 }).map((_, i) => <line key={`v${i}`} x1={i * 56} y1="0" x2={i * 56} y2="380" />)}
        {Array.from({ length: 8 }).map((_, i) => <line key={`h${i}`} x1="0" y1={i * 54} x2="560" y2={i * 54} />)}
      </g>
      <circle cx="500" cy="48" r="70" fill="#fff" opacity="0.08" />
      <circle cx="60" cy="340" r="90" fill="#fff" opacity="0.06" />

      {/* editor */}
      <g filter="url(#cl-sh)">
        <rect x="34" y="50" width="262" height="270" rx="14" fill="#0f172a" />
        <rect x="34" y="50" width="262" height="30" rx="14" fill="#1e293b" />
        <rect x="34" y="66" width="262" height="14" fill="#1e293b" />
        <circle cx="54" cy="65" r="4.5" fill="#f87171" /><circle cx="70" cy="65" r="4.5" fill="#fbbf24" /><circle cx="86" cy="65" r="4.5" fill="#4ade80" />
        <text x="214" y="69" fontSize="10" fill="#94a3b8" fontFamily="ui-monospace,monospace">index.html</text>
        <g fontFamily="ui-monospace,SFMono-Regular,Menlo,monospace" fontSize="11.5">
          <text x="50" y="106" fill="#475569">1</text><text x="70" y="106"><tspan fill="#f472b6">&lt;section</tspan><tspan fill="#a5b4fc"> class</tspan><tspan fill="#e2e8f0">=</tspan><tspan fill="#86efac">"hero"</tspan><tspan fill="#f472b6">&gt;</tspan></text>
          <text x="50" y="128" fill="#475569">2</text><text x="86" y="128"><tspan fill="#f472b6">&lt;h1&gt;</tspan><tspan fill="#e2e8f0">Hello, Web!</tspan><tspan fill="#f472b6">&lt;/h1&gt;</tspan></text>
          <text x="50" y="150" fill="#475569">3</text><text x="86" y="150"><tspan fill="#f472b6">&lt;p&gt;</tspan><tspan fill="#e2e8f0">I built this.</tspan><tspan fill="#f472b6">&lt;/p&gt;</tspan></text>
          <text x="50" y="172" fill="#475569">4</text><text x="86" y="172"><tspan fill="#f472b6">&lt;button&gt;</tspan><tspan fill="#e2e8f0">Start</tspan><tspan fill="#f472b6">&lt;/button&gt;</tspan></text>
          <text x="50" y="194" fill="#475569">5</text><text x="70" y="194" fill="#f472b6">&lt;/section&gt;</text>
          <text x="50" y="228" fill="#475569">6</text><text x="70" y="228"><tspan fill="#fbbf24">.hero</tspan><tspan fill="#e2e8f0"> {"{"}</tspan></text>
          <text x="50" y="250" fill="#475569">7</text><text x="86" y="250"><tspan fill="#a5b4fc">background</tspan><tspan fill="#e2e8f0">: </tspan><tspan fill="#86efac">linear-gradient</tspan><tspan fill="#e2e8f0">(…);</tspan></text>
          <text x="50" y="272" fill="#475569">8</text><text x="86" y="272"><tspan fill="#a5b4fc">border-radius</tspan><tspan fill="#e2e8f0">: </tspan><tspan fill="#fdba74">16px</tspan><tspan fill="#e2e8f0">;</tspan></text>
          <text x="50" y="294" fill="#475569">9</text><text x="70" y="294" fill="#e2e8f0">{"}"}</text>
        </g>
        <rect x="124" y="274" width="2" height="14" fill="#5eead4"><animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite" /></rect>
      </g>

      {/* run button */}
      <g>
        <circle cx="296" cy="185" r="26" fill="#ea580c" />
        <circle cx="296" cy="185" r="26" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
        <path d="M289 173 L309 185 L289 197 Z" fill="#fff" />
      </g>

      {/* preview */}
      <g filter="url(#cl-sh)">
        <rect x="318" y="86" width="214" height="238" rx="14" fill="#fff" />
        <rect x="318" y="86" width="214" height="28" rx="14" fill="#e2e8f0" />
        <rect x="318" y="100" width="214" height="14" fill="#e2e8f0" />
        <rect x="334" y="94" width="150" height="12" rx="6" fill="#fff" />
        <text x="344" y="103.5" fontSize="8" fill="#64748b" fontFamily="system-ui,sans-serif">localhost / preview</text>
        <rect x="332" y="128" width="186" height="116" rx="14" fill="url(#cl-hero)" />
        <text x="350" y="170" fontSize="20" fontWeight="800" fill="#fff" fontFamily="system-ui,sans-serif">Hello, Web!</text>
        <text x="350" y="190" fontSize="11" fill="#e0f2fe" fontFamily="system-ui,sans-serif">I built this.</text>
        <rect x="350" y="204" width="62" height="22" rx="11" fill="#ea580c" />
        <text x="381" y="219" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="system-ui,sans-serif">Start</text>
        <rect x="332" y="258" width="120" height="8" rx="4" fill="#e2e8f0" />
        <rect x="332" y="274" width="170" height="8" rx="4" fill="#eef2f7" />
        <rect x="332" y="290" width="90" height="8" rx="4" fill="#eef2f7" />
      </g>

      {/* floating chips */}
      <g fontFamily="ui-monospace,monospace" fontSize="11" fontWeight="700">
        <g transform="translate(442 40)"><rect width="76" height="26" rx="13" fill="#fff" fillOpacity="0.95" /><text x="38" y="17.5" textAnchor="middle" fill="#E34F26">&lt;/&gt; HTML</text></g>
        <g transform="translate(26 12)"><rect width="64" height="26" rx="13" fill="#fff" fillOpacity="0.95" /><text x="32" y="17.5" textAnchor="middle" fill="#1572B6">{"{ }"} CSS</text></g>
        <g transform="translate(420 332)"><rect width="104" height="26" rx="13" fill="#fff" fillOpacity="0.95" /><text x="52" y="17.5" textAnchor="middle" fill="#21759B">WordPress</text></g>
      </g>
    </svg>
  );
}

/** Three-column "structure / style / content" scene for the intro page banner. */
export function ThreeLayersIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 260" role="img" aria-label="HTML structure, CSS style and WordPress content working together" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="0.6" stopColor="#3730a3" />
          <stop offset="1" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="720" height="260" fill="url(#tl-bg)" />
      <g opacity="0.12" stroke="#fff">
        {Array.from({ length: 19 }).map((_, i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="260" />)}
        {Array.from({ length: 8 }).map((_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2="720" y2={i * 40} />)}
      </g>
      {/* three stacked cards on the right */}
      <g transform="translate(340 44) scale(0.85)" fontFamily="system-ui,sans-serif">
        <g transform="translate(0 0)">
          <rect width="130" height="170" rx="14" fill="#fff" fillOpacity="0.96" />
          <rect x="12" y="14" width="106" height="34" rx="8" fill="#fee2d6" /><text x="65" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#E34F26">HTML</text>
          <rect x="12" y="60" width="106" height="9" rx="4.5" fill="#e2e8f0" /><rect x="12" y="76" width="80" height="9" rx="4.5" fill="#e2e8f0" /><rect x="12" y="92" width="94" height="9" rx="4.5" fill="#e2e8f0" />
          <rect x="12" y="112" width="48" height="40" rx="6" fill="#f1f5f9" /><rect x="70" y="112" width="48" height="40" rx="6" fill="#f1f5f9" />
          <text x="65" y="164" textAnchor="middle" fontSize="9" fill="#64748b">Structure</text>
        </g>
        <g transform="translate(146 -14)">
          <rect width="130" height="170" rx="14" fill="#fff" fillOpacity="0.96" />
          <rect x="12" y="14" width="106" height="34" rx="8" fill="#dbeafe" /><text x="65" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1572B6">CSS</text>
          <rect x="12" y="60" width="106" height="52" rx="10" fill="#5a5ee8" /><circle cx="36" cy="86" r="12" fill="#fff" fillOpacity="0.9" />
          <rect x="58" y="78" width="50" height="7" rx="3.5" fill="#fff" fillOpacity="0.9" /><rect x="58" y="90" width="34" height="7" rx="3.5" fill="#fff" fillOpacity="0.6" />
          <rect x="12" y="122" width="106" height="22" rx="11" fill="#ea580c" />
          <text x="65" y="164" textAnchor="middle" fontSize="9" fill="#64748b">Style</text>
        </g>
        <g transform="translate(292 0)">
          <rect width="130" height="170" rx="14" fill="#fff" fillOpacity="0.96" />
          <rect x="12" y="14" width="106" height="34" rx="8" fill="#cffafe" /><text x="65" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#21759B">WordPress</text>
          {[60, 84, 108].map((y) => (
            <g key={y}><rect x="12" y={y} width="30" height="18" rx="5" fill="#99f6e4" /><rect x="50" y={y + 2} width="68" height="6" rx="3" fill="#e2e8f0" /><rect x="50" y={y + 11} width="46" height="6" rx="3" fill="#eef2f7" /></g>
          ))}
          <rect x="12" y="134" width="106" height="14" rx="7" fill="#f1f5f9" />
          <text x="65" y="164" textAnchor="middle" fontSize="9" fill="#64748b">Content</text>
        </g>
      </g>
    </svg>
  );
}
