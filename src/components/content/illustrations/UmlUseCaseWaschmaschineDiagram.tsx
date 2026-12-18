export function UmlUseCaseWaschmaschineDiagram() {
  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          UML-Anwendungsfalldiagramm: Waschmaschine
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: T01_Anwendungsfalldiagramm_Waschmaschine.pdf
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 760 400" className="mx-auto w-full max-w-[760px]" role="img" aria-label="UML-Anwendungsfalldiagramm Waschmaschine mit Hausmann, Kundendienst-Mitarbeiter, include, extend und Generalisierung">
          <defs>
            <marker id="uc-open-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
              <path d="M2,2 L10,6 L2,10" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </marker>
            <marker id="uc-hollow-tri" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="12" markerHeight="12" orient="auto-start-reverse">
              <path d="M2,2 L12,7 L2,12 Z" fill="white" className="dark:fill-ink-900" stroke="currentColor" strokeWidth="1.6" />
            </marker>
          </defs>

          {/* System boundary */}
          <rect x="140" y="10" width="468" height="378" rx="8" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-ink-400 dark:text-ink-600" />
          <text x="374" y="34" textAnchor="middle" className="fill-ink-900 text-sm font-bold dark:fill-white">Waschmaschine</text>

          {/* Actor Left: Hausmann */}
          <g className="text-ink-800 dark:text-ink-200" stroke="currentColor" fill="none" strokeWidth="1.8">
            <circle cx="58" cy="112" r="14" />
            <line x1="58" y1="126" x2="58" y2="170" />
            <line x1="34" y1="142" x2="82" y2="142" />
            <line x1="58" y1="170" x2="38" y2="202" />
            <line x1="58" y1="170" x2="78" y2="202" />
          </g>
          <text x="58" y="222" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-ink-100">Hausmann</text>

          {/* Actor Right: Kundendienst-Mitarbeiter */}
          <g className="text-ink-800 dark:text-ink-200" stroke="currentColor" fill="none" strokeWidth="1.8">
            <circle cx="688" cy="232" r="14" />
            <line x1="688" y1="246" x2="688" y2="290" />
            <line x1="664" y1="262" x2="712" y2="262" />
            <line x1="688" y1="290" x2="668" y2="322" />
            <line x1="688" y1="290" x2="708" y2="322" />
          </g>
          <text x="688" y="342" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-ink-100">Kundendienst-</text>
          <text x="688" y="357" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-ink-100">Mitarbeiter</text>

          {/* Use Case: Buntwaesche waschen */}
          <ellipse cx="385" cy="128" rx="76" ry="26" className="fill-sky-50 stroke-sky-600 dark:fill-sky-500/15 dark:stroke-sky-400" strokeWidth="1.6" />
          <text x="385" y="125" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">Buntwäsche</text>
          <text x="385" y="140" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">waschen</text>

          {/* Use Case: Kochwaesche waschen */}
          <ellipse cx="235" cy="176" rx="74" ry="26" className="fill-sky-50 stroke-sky-600 dark:fill-sky-500/15 dark:stroke-sky-400" strokeWidth="1.6" />
          <text x="235" y="173" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">Kochwäsche</text>
          <text x="235" y="188" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">waschen</text>

          {/* Use Case: Schleudern und trocknen */}
          <ellipse cx="512" cy="84" rx="76" ry="25" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-500/15 dark:stroke-emerald-400" strokeWidth="1.6" />
          <text x="512" y="81" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">Schleudern und</text>
          <text x="512" y="96" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">trocknen</text>

          {/* Use Case: Waesche waschen (with Extension Point) */}
          <ellipse cx="385" cy="242" rx="82" ry="30" className="fill-brand-50 stroke-brand-600 dark:fill-brand-500/15 dark:stroke-brand-400" strokeWidth="1.8" />
          <text x="385" y="234" textAnchor="middle" className="fill-ink-900 text-xs font-bold dark:fill-white">Wäsche waschen</text>
          <line x1="312" y1="241" x2="458" y2="241" className="stroke-brand-400" strokeWidth="1" />
          <text x="385" y="253" textAnchor="middle" className="fill-ink-600 text-[9px] font-semibold dark:fill-ink-300">Extension point:</text>
          <text x="385" y="264" textAnchor="middle" className="fill-ink-600 text-[9px] dark:fill-ink-300">Vor dem Waschgang</text>

          {/* Use Case: Vorwaschgang */}
          <ellipse cx="235" cy="342" rx="74" ry="24" className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/15 dark:stroke-amber-400" strokeWidth="1.6" />
          <text x="235" y="346" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">Vorwaschgang</text>

          {/* Note: Falls sehr schmutzig */}
          <rect x="155" y="262" width="122" height="30" rx="4" className="fill-amber-50 stroke-amber-500 dark:fill-amber-500/10 dark:stroke-amber-400" strokeWidth="1.2" />
          <text x="216" y="281" textAnchor="middle" className="fill-amber-900 text-[10px] font-medium dark:fill-amber-200">Falls sehr schmutzig</text>
          <line x1="277" y1="277" x2="314" y2="294" strokeDasharray="3 3" className="stroke-amber-500" strokeWidth="1.2" />

          {/* Use Case: Fehlermeldung lesen */}
          <ellipse cx="515" cy="342" rx="76" ry="25" className="fill-violet-50 stroke-violet-600 dark:fill-violet-500/15 dark:stroke-violet-400" strokeWidth="1.6" />
          <text x="515" y="339" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">Fehlermeldung</text>
          <text x="515" y="354" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">lesen</text>

          {/* Associations */}
          <line x1="86" y1="142" x2="309" y2="128" className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.5" />
          <line x1="86" y1="150" x2="170" y2="168" className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.5" />
          <line x1="660" y1="268" x2="578" y2="326" className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.5" />

          {/* Generalization arrows to Waesche waschen */}
          <line x1="385" y1="154" x2="385" y2="210" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#uc-hollow-tri)" />
          <line x1="286" y1="196" x2="326" y2="220" className="text-ink-700 dark:text-ink-300" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#uc-hollow-tri)" />

          {/* <<include>> Waesche waschen --> Schleudern und trocknen */}
          <line x1="428" y1="216" x2="498" y2="110" strokeDasharray="5 4" className="text-emerald-700 dark:text-emerald-400" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#uc-open-arrow)" />
          <text x="492" y="178" textAnchor="middle" className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">«include»</text>

          {/* <<extend>> Vorwaschgang --> Waesche waschen */}
          <line x1="280" y1="322" x2="344" y2="269" strokeDasharray="5 4" className="text-amber-700 dark:text-amber-400" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#uc-open-arrow)" />
          <text x="342" y="309" textAnchor="middle" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">«extend»</text>
        </svg>
      </div>

      <p className="text-xs leading-relaxed text-ink-600 dark:text-ink-300">
        <strong>Merksatz zur Pfeilrichtung (laut T01):</strong> <em>„Fall A schließt Fall B ein“</em> (Basis-Fall <strong>Wäsche waschen</strong> ⇢ <code>«include»</code> ⇢ <strong>Schleudern und trocknen</strong>) bzw. <em>„Fall X erweitert Fall Y“</em> (<strong>Vorwaschgang</strong> ⇢ <code>«extend»</code> ⇢ <strong>Wäsche waschen</strong>).
      </p>
    </div>
  )
}
