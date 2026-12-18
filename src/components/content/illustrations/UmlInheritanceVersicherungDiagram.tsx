export function UmlInheritanceVersicherungDiagram() {
  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Vererbungshierarchie: Versicherungsobjekt (Ergänzende Musterlösung zu A3.09)
        </span>
        <span className="rounded bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
          AP1 Frühjahr 2023
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 640 310" className="mx-auto w-full max-w-[640px]" role="img" aria-label="UML Vererbungsdiagramm Versicherungsobjekt als Oberklasse für KFZ und Immobilie">
          {/* Superclass: Versicherungsobjekt */}
          <rect x="200" y="14" width="240" height="114" rx="4" className="fill-white stroke-ink-800 dark:fill-ink-950 dark:stroke-ink-200" strokeWidth="1.8" />
          <rect x="200" y="14" width="240" height="28" rx="4" className="fill-brand-50 stroke-ink-800 dark:fill-brand-500/20 dark:stroke-ink-200" strokeWidth="1.6" />
          <text x="320" y="33" textAnchor="middle" className="fill-ink-950 text-xs font-bold italic dark:fill-white">Versicherungsobjekt</text>
          <text x="214" y="58" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">neupreis</text>
          <text x="214" y="73" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">baujahr</text>
          <text x="214" y="88" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">schadenshoehe</text>
          <line x1="200" y1="95" x2="440" y2="95" className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.2" />
          <text x="214" y="110" className="fill-ink-800 font-mono text-[11px] italic dark:fill-ink-200">restwertBerechnen()</text>
          <text x="214" y="123" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">auszahlen()</text>

          {/* Inheritance connectors */}
          <polygon points="320,128 311,144 329,144" className="fill-white stroke-ink-800 dark:fill-ink-900 dark:stroke-ink-200" strokeWidth="1.6" />
          <line x1="320" y1="144" x2="320" y2="164" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
          <line x1="150" y1="164" x2="490" y2="164" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
          <line x1="150" y1="164" x2="150" y2="188" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
          <line x1="490" y1="164" x2="490" y2="188" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />

          {/* Subclass 1: KFZ */}
          <rect x="40" y="188" width="220" height="106" rx="4" className="fill-white stroke-ink-800 dark:fill-ink-950 dark:stroke-ink-200" strokeWidth="1.8" />
          <rect x="40" y="188" width="220" height="26" rx="4" className="fill-sky-50 stroke-ink-800 dark:fill-sky-500/20 dark:stroke-ink-200" strokeWidth="1.6" />
          <text x="150" y="205" textAnchor="middle" className="fill-ink-950 text-xs font-bold dark:fill-white">KFZ</text>
          <text x="54" y="230" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">hersteller</text>
          <text x="54" y="245" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">typschluessel</text>
          <text x="54" y="260" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">laufleistung</text>
          <line x1="40" y1="268" x2="260" y2="268" className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.2" />
          <text x="54" y="285" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">restwertBerechnen()</text>

          {/* Subclass 2: Immobilie */}
          <rect x="380" y="188" width="220" height="106" rx="4" className="fill-white stroke-ink-800 dark:fill-ink-950 dark:stroke-ink-200" strokeWidth="1.8" />
          <rect x="380" y="188" width="220" height="26" rx="4" className="fill-emerald-50 stroke-ink-800 dark:fill-emerald-500/20 dark:stroke-ink-200" strokeWidth="1.6" />
          <text x="490" y="205" textAnchor="middle" className="fill-ink-950 text-xs font-bold dark:fill-white">Immobilie</text>
          <text x="394" y="230" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">wohnflaeche</text>
          <text x="394" y="245" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">lagebewertung</text>
          <line x1="380" y1="256" x2="600" y2="256" className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.2" />
          <text x="394" y="272" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">restwertBerechnen()</text>
          <text x="394" y="287" className="fill-ink-800 font-mono text-[11px] dark:fill-ink-200">getLagebewertung()</text>
        </svg>
      </div>

      <p className="text-xs text-ink-600 dark:text-ink-300">
        <strong>Warum steht <code>restwertBerechnen()</code> in beiden Unterklassen?</strong> Laut Aufgabenhinweis erfolgt die Restwertberechnung bei KFZ und Immobilie unterschiedlich — beide Unterklassen überschreiben (implementieren) diese Methode jeweils spezifisch, während <code>auszahlen()</code> einmalig von der Oberklasse geerbt wird.
      </p>
    </div>
  )
}
