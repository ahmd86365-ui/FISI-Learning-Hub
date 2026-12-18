export function KiSlopeRoadAnalogyDiagram() {
  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Landstraßen-Analogie: Steigung zeigt Richtung &amp; Entfernung zum Ziel
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: KI_lang_v4_Druckfassung_1.pdf (Folien 18–22)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 300"
          className="mx-auto w-full max-w-[760px]"
          role="img"
          aria-label="Talprofil der Landstraße von km 16 bis km 22 mit Gasthaus Zur Mühle im Minimum und Steigungsschildern -0,3 bis +0,3"
        >
          <defs>
            <marker
              id="ki-road-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M1,1.5 L8.5,5 L1,8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </marker>
          </defs>

          {/* One-way badge */}
          <rect x="305" y="10" width="150" height="28" rx="6" className="fill-sky-600 dark:fill-sky-500" />
          <text x="380" y="29" textAnchor="middle" className="fill-white text-xs font-bold">
            Einbahnstraße →
          </text>

          {/* Valley road curve */}
          <path
            d="M 35,95 Q 200,190 380,200 Q 560,190 725,95"
            fill="none"
            className="stroke-ink-800 dark:stroke-ink-200"
            strokeWidth="3.5"
          />

          {/* Gasthaus Zur Mühle in the minimum */}
          <g transform="translate(348, 136)">
            <rect x="8" y="24" width="48" height="36" rx="2" className="fill-amber-50 stroke-amber-700 dark:fill-amber-500/20 dark:stroke-amber-300" strokeWidth="1.6" />
            <polygon points="2,26 32,4 62,26" className="fill-rose-500/80 stroke-rose-700 dark:fill-rose-500/70 dark:stroke-rose-300" strokeWidth="1.4" />
            <rect x="25" y="40" width="14" height="20" rx="1" className="fill-amber-700/80 dark:fill-amber-300/80" />
          </g>
          <text x="380" y="82" textAnchor="middle" className="fill-ink-900 text-xs font-bold dark:fill-white">
            Gasthaus Zur Mühle (Ziel / Minimum)
          </text>

          {/* Slope signs */}
          {[
            { x: 105, y: 126, label: '-0,3', pct: '-30 %', color: 'rose' },
            { x: 200, y: 164, label: '-0,2', pct: '-20 %', color: 'rose' },
            { x: 295, y: 188, label: '-0,1', pct: '-10 %', color: 'rose' },
            { x: 465, y: 188, label: '+0,1', pct: '+10 %', color: 'emerald' },
            { x: 560, y: 164, label: '+0,2', pct: '+20 %', color: 'emerald' },
            { x: 655, y: 126, label: '+0,3', pct: '+30 %', color: 'emerald' },
          ].map((sign) => (
            <g key={sign.x}>
              <line x1={sign.x} y1={sign.y} x2={sign.x} y2={sign.y - 36} className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="2" />
              <polygon
                points={`${sign.x},${sign.y - 74} ${sign.x - 24},${sign.y - 34} ${sign.x + 24},${sign.y - 34}`}
                className="fill-white stroke-rose-600 dark:fill-ink-900 dark:stroke-rose-400"
                strokeWidth="2.4"
              />
              <text x={sign.x} y={sign.y - 42} textAnchor="middle" className="fill-ink-900 font-mono text-[11px] font-bold dark:fill-white">
                {sign.label}
              </text>
            </g>
          ))}

          {/* km markers */}
          {[
            { x: 45, y: 124, km: 'km 16' },
            { x: 152, y: 168, km: 'km 17' },
            { x: 248, y: 198, km: 'km 18' },
            { x: 512, y: 198, km: 'km 20' },
            { x: 608, y: 168, km: 'km 21' },
            { x: 715, y: 124, km: 'km 22' },
          ].map((m) => (
            <text key={m.km} x={m.x} y={m.y} textAnchor="middle" className="fill-ink-500 font-mono text-[10.5px] font-semibold dark:fill-ink-400">
              {m.km}
            </text>
          ))}

          {/* Direction arrows below valley */}
          <line
            x1="80"
            y1="224"
            x2="335"
            y2="224"
            className="text-sky-600 dark:text-sky-400"
            stroke="currentColor"
            strokeWidth="2.2"
            markerEnd="url(#ki-road-arrow)"
          />
          <text x="208" y="242" textAnchor="middle" className="fill-sky-700 text-[11px] font-semibold dark:fill-sky-300">
            Steigung negativ → nach rechts (+) gehen
          </text>

          <line
            x1="680"
            y1="224"
            x2="425"
            y2="224"
            className="text-emerald-600 dark:text-emerald-400"
            stroke="currentColor"
            strokeWidth="2.2"
            markerEnd="url(#ki-road-arrow)"
          />
          <text x="552" y="242" textAnchor="middle" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-300">
            Steigung positiv → nach links (−) gehen
          </text>

          {/* Summary bar */}
          <rect
            x="24"
            y="258"
            width="712"
            height="32"
            rx="7"
            className="fill-ink-50 stroke-ink-200 dark:fill-ink-800/60 dark:stroke-ink-700"
            strokeWidth="1.2"
          />
          <text x="380" y="278" textAnchor="middle" className="fill-ink-800 text-[11.5px] font-semibold dark:fill-ink-100">
            Betrag groß (|0,3|) → Ziel weit entfernt → große Schritte · Betrag klein (|0,1|) → dicht am Ziel → kleine Schritte
          </text>
        </svg>
      </div>
    </div>
  )
}
