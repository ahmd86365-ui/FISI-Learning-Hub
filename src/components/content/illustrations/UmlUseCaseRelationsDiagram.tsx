export function UmlUseCaseRelationsDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Beziehungen im Anwendungsfalldiagramm im direkten Vergleich
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          T01 · Loe1.07 · Loe1.08
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Include */}
        <div className="space-y-2.5 rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5 dark:border-emerald-500/25 dark:bg-emerald-500/5">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            1. «include» (Pflicht)
          </div>
          <svg viewBox="0 0 240 72" className="w-full" role="img" aria-label="Include Beziehung">
            <ellipse cx="52" cy="36" rx="46" ry="20" className="fill-white stroke-emerald-600 dark:fill-ink-950 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="52" y="33" textAnchor="middle" className="fill-ink-900 text-[9px] font-semibold dark:fill-white">Termin</text>
            <text x="52" y="45" textAnchor="middle" className="fill-ink-900 text-[9px] font-semibold dark:fill-white">anfragen</text>

            <line x1="98" y1="36" x2="146" y2="36" strokeDasharray="4 3" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.5" />
            <path d="M140,31 L148,36 L140,41" fill="none" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="123" y="25" textAnchor="middle" className="fill-emerald-700 text-[9px] font-bold dark:fill-emerald-300">«include»</text>

            <ellipse cx="192" cy="36" rx="40" ry="20" className="fill-white stroke-emerald-600 dark:fill-ink-950 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="192" y="40" textAnchor="middle" className="fill-ink-900 text-[10px] font-semibold dark:fill-white">Login</text>
          </svg>
          <p className="text-xs text-ink-600 dark:text-ink-300">
            Der Basis-Fall enthält <strong>immer</strong> den eingeschlossenen Fall (z. B. <em>Login</em> bei jeder Terminanfrage in Loe1.07).
          </p>
        </div>

        {/* Extend */}
        <div className="space-y-2.5 rounded-lg border border-amber-200 bg-amber-50/40 p-3.5 dark:border-amber-500/25 dark:bg-amber-500/5">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            2. «extend» (Optional)
          </div>
          <svg viewBox="0 0 240 72" className="w-full" role="img" aria-label="Extend Beziehung">
            <ellipse cx="52" cy="36" rx="46" ry="20" className="fill-white stroke-amber-600 dark:fill-ink-950 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="52" y="33" textAnchor="middle" className="fill-ink-900 text-[9px] font-semibold dark:fill-white">Platz</text>
            <text x="52" y="45" textAnchor="middle" className="fill-ink-900 text-[9px] font-semibold dark:fill-white">reservieren</text>

            <line x1="146" y1="36" x2="100" y2="36" strokeDasharray="4 3" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="1.5" />
            <path d="M107,31 L99,36 L107,41" fill="none" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="123" y="25" textAnchor="middle" className="fill-amber-700 text-[9px] font-bold dark:fill-amber-300">«extend»</text>

            <ellipse cx="192" cy="36" rx="44" ry="20" className="fill-white stroke-amber-600 dark:fill-ink-950 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="192" y="33" textAnchor="middle" className="fill-ink-900 text-[8.5px] font-semibold dark:fill-white">Sonderwünsche</text>
            <text x="192" y="45" textAnchor="middle" className="fill-ink-900 text-[8.5px] font-semibold dark:fill-white">angeben</text>
          </svg>
          <p className="text-xs text-ink-600 dark:text-ink-300">
            Optionale Erweiterung unter einer <strong>Bedingung</strong> (Notiz: <em>„Wenn Sonderwünsche vorhanden“</em> in Loe1.08). Pfeil zeigt <strong>zum Basis-Fall</strong>.
          </p>
        </div>

        {/* Generalisierung */}
        <div className="space-y-2.5 rounded-lg border border-indigo-200 bg-indigo-50/40 p-3.5 dark:border-indigo-500/25 dark:bg-indigo-500/5">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            3. Generalisierung (Vererbung)
          </div>
          <svg viewBox="0 0 240 72" className="w-full" role="img" aria-label="Generalisierung zwischen Akteuren">
            <rect x="8" y="18" width="84" height="36" rx="6" className="fill-white stroke-indigo-600 dark:fill-ink-950 dark:stroke-indigo-400" strokeWidth="1.5" />
            <text x="50" y="40" textAnchor="middle" className="fill-ink-900 text-[10px] font-bold dark:fill-white">Firmenkunde</text>

            <line x1="92" y1="36" x2="142" y2="36" className="stroke-indigo-700 dark:stroke-indigo-400" strokeWidth="1.5" />
            <polygon points="142,29 154,36 142,43" className="fill-white stroke-indigo-700 dark:fill-ink-950 dark:stroke-indigo-400" strokeWidth="1.5" />

            <rect x="156" y="18" width="76" height="36" rx="6" className="fill-white stroke-indigo-600 dark:fill-ink-950 dark:stroke-indigo-400" strokeWidth="1.5" />
            <text x="194" y="40" textAnchor="middle" className="fill-ink-900 text-[10px] font-bold dark:fill-white">Kunde</text>
          </svg>
          <p className="text-xs text-ink-600 dark:text-ink-300">
            Hohles Dreieck zeigt zum <strong>allgemeinen Fall</strong>. Der Spezialfall (z. B. <em>Firmenkunde</em> oder <em>Administrator</em>) kann alles, was der allgemeine Akteur kann, plus Extras.
          </p>
        </div>
      </div>
    </div>
  )
}
