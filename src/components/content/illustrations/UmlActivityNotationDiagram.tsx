export function UmlActivityNotationDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          UML-Aktivitätsdiagramm: Symbole &amp; Ablauf am Beispiel Rechnungsprüfung
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          T02 · A2.05 (AP1 25h)
        </span>
      </div>

      {/* Symbol legend */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        <div className="flex flex-col items-center rounded-lg border border-ink-200 bg-ink-50/50 p-2.5 text-center dark:border-ink-800 dark:bg-ink-950/40">
          <svg viewBox="0 0 40 28" className="h-7 w-10">
            <circle cx="20" cy="14" r="8" className="fill-ink-900 dark:fill-white" />
          </svg>
          <span className="mt-1 text-[0.7rem] font-bold text-ink-900 dark:text-white">Startknoten</span>
        </div>

        <div className="flex flex-col items-center rounded-lg border border-ink-200 bg-ink-50/50 p-2.5 text-center dark:border-ink-800 dark:bg-ink-950/40">
          <svg viewBox="0 0 64 28" className="h-7 w-16">
            <rect x="4" y="4" width="56" height="20" rx="8" className="fill-brand-50 stroke-brand-600 dark:fill-brand-500/20 dark:stroke-brand-400" strokeWidth="1.6" />
          </svg>
          <span className="mt-1 text-[0.7rem] font-bold text-ink-900 dark:text-white">Aktion</span>
        </div>

        <div className="flex flex-col items-center rounded-lg border border-ink-200 bg-ink-50/50 p-2.5 text-center dark:border-ink-800 dark:bg-ink-950/40">
          <svg viewBox="0 0 40 28" className="h-7 w-10">
            <polygon points="20,2 32,14 20,26 8,14" className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400" strokeWidth="1.6" />
          </svg>
          <span className="mt-1 text-[0.7rem] font-bold text-ink-900 dark:text-white">Entscheidung / Oder</span>
        </div>

        <div className="flex flex-col items-center rounded-lg border border-ink-200 bg-ink-50/50 p-2.5 text-center dark:border-ink-800 dark:bg-ink-950/40">
          <svg viewBox="0 0 64 28" className="h-7 w-16">
            <rect x="8" y="11" width="48" height="5" rx="1" className="fill-ink-900 dark:fill-white" />
            <line x1="20" y1="16" x2="20" y2="26" className="stroke-ink-600 dark:stroke-ink-300" strokeWidth="1.5" />
            <line x1="44" y1="16" x2="44" y2="26" className="stroke-ink-600 dark:stroke-ink-300" strokeWidth="1.5" />
          </svg>
          <span className="mt-1 text-[0.7rem] font-bold text-ink-900 dark:text-white">Teilung / Sync (Und)</span>
        </div>

        <div className="flex flex-col items-center rounded-lg border border-ink-200 bg-ink-50/50 p-2.5 text-center dark:border-ink-800 dark:bg-ink-950/40">
          <svg viewBox="0 0 64 28" className="h-7 w-16">
            <rect x="6" y="4" width="52" height="20" className="fill-sky-50 stroke-sky-600 dark:fill-sky-500/20 dark:stroke-sky-400" strokeWidth="1.6" />
          </svg>
          <span className="mt-1 text-[0.7rem] font-bold text-ink-900 dark:text-white">Objektknoten</span>
        </div>

        <div className="flex flex-col items-center rounded-lg border border-ink-200 bg-ink-50/50 p-2.5 text-center dark:border-ink-800 dark:bg-ink-950/40">
          <svg viewBox="0 0 40 28" className="h-7 w-10">
            <circle cx="20" cy="14" r="9" fill="none" className="stroke-ink-900 dark:stroke-white" strokeWidth="1.6" />
            <circle cx="20" cy="14" r="5" className="fill-ink-900 dark:fill-white" />
          </svg>
          <span className="mt-1 text-[0.7rem] font-bold text-ink-900 dark:text-white">Endknoten</span>
        </div>
      </div>

      {/* Compact SVG Process Flow: A2.05 Rechnungspruefung */}
      <div className="overflow-x-auto rounded-lg border border-ink-100 bg-ink-50/40 p-3 dark:border-ink-800 dark:bg-ink-950/40">
        <div className="mb-2 text-[0.7rem] font-bold uppercase tracking-wider text-ink-500 dark:text-ink-400">
          Ergänzende Musterlösung zu A2.05 (Rechnungsprüfung AP1 Herbst 2025)
        </div>
        <svg viewBox="0 0 740 270" className="mx-auto w-full max-w-[740px]" role="img" aria-label="Aktivitätsdiagramm Rechnungsprüfung mit automatischer Prüfung, manueller Prüfung ab 1000 EUR und paralleler Bezahlung und Archivierung">
          <defs>
            <marker id="act-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </marker>
          </defs>

          {/* Start -> Automatische Pruefung */}
          <circle cx="36" cy="56" r="8" className="fill-ink-900 dark:fill-white" />
          <line x1="44" y1="56" x2="78" y2="56" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />

          <rect x="82" y="36" width="118" height="40" rx="12" className="fill-brand-50 stroke-brand-600 dark:fill-brand-500/20 dark:stroke-brand-400" strokeWidth="1.6" />
          <text x="141" y="53" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Automatische</text>
          <text x="141" y="66" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Prüfung</text>

          {/* Decision 1: ok? */}
          <line x1="200" y1="56" x2="226" y2="56" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <polygon points="244,40 260,56 244,72 228,56" className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400" strokeWidth="1.6" />

          {/* Branch: [nicht ok] -> Ablehnung -> End */}
          <line x1="244" y1="72" x2="244" y2="176" className="text-rose-600 dark:text-rose-400" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <text x="208" y="114" className="fill-rose-700 text-[9.5px] font-semibold dark:fill-rose-300">[nicht ok]</text>

          <rect x="192" y="180" width="104" height="34" rx="10" className="fill-rose-50 stroke-rose-600 dark:fill-rose-500/20 dark:stroke-rose-400" strokeWidth="1.5" />
          <text x="244" y="201" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Ablehnung</text>
          <line x1="244" y1="214" x2="244" y2="240" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <circle cx="244" cy="252" r="9" fill="none" className="stroke-ink-900 dark:stroke-white" strokeWidth="1.6" />
          <circle cx="244" cy="252" r="5" className="fill-ink-900 dark:fill-white" />

          {/* Branch: [ok] -> Decision 2: >= 1000 EUR */}
          <line x1="260" y1="56" x2="310" y2="56" className="text-emerald-700 dark:text-emerald-400" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <text x="285" y="48" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-semibold dark:fill-emerald-300">[ok]</text>

          <polygon points="328,40 344,56 328,72 312,56" className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400" strokeWidth="1.6" />

          {/* [>= 1000 EUR] -> Manuelle Pruefung -> Decision 3 */}
          <line x1="328" y1="72" x2="328" y2="108" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <text x="334" y="94" className="fill-ink-700 text-[9px] font-semibold dark:fill-ink-300">[&gt;= 1.000 EUR]</text>

          <rect x="276" y="112" width="104" height="34" rx="10" className="fill-brand-50 stroke-brand-600 dark:fill-brand-500/20 dark:stroke-brand-400" strokeWidth="1.5" />
          <text x="328" y="133" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Manuelle Prüfung</text>

          <line x1="380" y1="129" x2="412" y2="129" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <polygon points="430,113 446,129 430,145 414,129" className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400" strokeWidth="1.6" />

          {/* Manuelle Pruefung [nicht ok] -> Ablehnung */}
          <polyline points="430,145 430,197 300,197" fill="none" className="text-rose-600 dark:text-rose-400" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <text x="382" y="190" className="fill-rose-700 text-[9px] font-semibold dark:fill-rose-300">[nicht ok]</text>

          {/* [< 1000 EUR] & Manuelle [ok] -> Merge diamond */}
          <line x1="344" y1="56" x2="464" y2="56" className="text-emerald-700 dark:text-emerald-400" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <text x="404" y="48" textAnchor="middle" className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300">[&lt; 1.000 EUR]</text>

          <polyline points="446,129 482,129 482,74" fill="none" className="text-emerald-700 dark:text-emerald-400" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <text x="466" y="122" className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300">[ok]</text>

          {/* Merge (Oder) */}
          <polygon points="482,40 498,56 482,72 466,56" className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400" strokeWidth="1.6" />

          {/* Fork bar (Teilung) */}
          <line x1="498" y1="56" x2="526" y2="56" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <rect x="528" y="20" width="5" height="90" rx="1" className="fill-ink-900 dark:fill-white" />

          {/* Parallel actions: bezahlen & archivieren */}
          <line x1="533" y1="36" x2="558" y2="36" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <rect x="562" y="20" width="96" height="32" rx="10" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-500/20 dark:stroke-emerald-400" strokeWidth="1.5" />
          <text x="610" y="40" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Bezahlen</text>

          <line x1="533" y1="90" x2="558" y2="90" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <rect x="562" y="74" width="96" height="32" rx="10" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-500/20 dark:stroke-emerald-400" strokeWidth="1.5" />
          <text x="610" y="94" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Archivieren</text>

          {/* Join bar (Synchronisation) -> End */}
          <line x1="658" y1="36" x2="682" y2="36" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <line x1="658" y1="90" x2="682" y2="90" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <rect x="684" y="20" width="5" height="90" rx="1" className="fill-ink-900 dark:fill-white" />

          <line x1="689" y1="64" x2="710" y2="64" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#act-arrow)" />
          <circle cx="722" cy="64" r="9" fill="none" className="stroke-ink-900 dark:stroke-white" strokeWidth="1.6" />
          <circle cx="722" cy="64" r="5" className="fill-ink-900 dark:fill-white" />
        </svg>
      </div>
    </div>
  )
}
