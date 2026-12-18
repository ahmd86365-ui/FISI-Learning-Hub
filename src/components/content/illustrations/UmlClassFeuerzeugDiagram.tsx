export function UmlClassFeuerzeugDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          UML-Klassendiagramm: Feuerzeug (Name, Zustand, Verhalten)
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: T03_Klassendiagramm_Feuerzeug.pdf
        </span>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
        {/* UML Class Box */}
        <div className="overflow-hidden rounded-lg border-2 border-ink-800 bg-white font-mono text-xs shadow-sm dark:border-ink-300 dark:bg-ink-950">
          <div className="border-b-2 border-ink-800 bg-brand-50 px-4 py-2.5 text-center text-sm font-bold text-ink-950 dark:border-ink-300 dark:bg-brand-500/15 dark:text-white">
            Feuerzeug
          </div>
          <div className="space-y-1 border-b-2 border-ink-800 px-4 py-3 text-ink-800 dark:border-ink-300 dark:text-ink-200">
            <div><span className="font-bold text-rose-600 dark:text-rose-400">−</span> farbe: <span className="text-sky-700 dark:text-sky-300">Farbe</span></div>
            <div><span className="font-bold text-rose-600 dark:text-rose-400">−</span> fuellstand: <span className="text-sky-700 dark:text-sky-300">ganze Zahl</span></div>
            <div><span className="font-bold text-rose-600 dark:text-rose-400">−</span> flammhoehenEinstellung: <span className="text-sky-700 dark:text-sky-300">klein/mittel/gross</span></div>
            <div><span className="font-bold text-rose-600 dark:text-rose-400">−</span> ausgangsVentilOffen: <span className="text-sky-700 dark:text-sky-300">ja / nein</span></div>
            <div><span className="font-bold text-rose-600 dark:text-rose-400">−</span> brennt: <span className="text-sky-700 dark:text-sky-300">ja / nein</span></div>
          </div>
          <div className="space-y-1 px-4 py-3 text-ink-800 dark:text-ink-200">
            <div><span className="font-bold text-emerald-600 dark:text-emerald-400">+</span> zuendungBetaetigen()</div>
            <div><span className="font-bold text-emerald-600 dark:text-emerald-400">+</span> ventilSchliessen()</div>
            <div><span className="font-bold text-emerald-600 dark:text-emerald-400">+</span> fuellstandUeberpruefen(): <span className="text-violet-700 dark:text-violet-300">ganze Zahl</span></div>
            <div><span className="font-bold text-emerald-600 dark:text-emerald-400">+</span> tankFuellen()</div>
            <div>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">+</span> flammhoeheStellen(
              <span className="text-amber-700 dark:text-amber-300">hoehe: klein/mittel/gross</span>)
            </div>
          </div>
        </div>

        {/* Annotations */}
        <div className="space-y-2.5 text-xs">
          <div className="rounded-lg border border-brand-200 bg-brand-50/40 p-3 dark:border-brand-500/20 dark:bg-brand-500/5">
            <strong className="text-brand-800 dark:text-brand-300">1. Klassenname (oben):</strong>{' '}
            <span className="text-ink-700 dark:text-ink-300">Beschreibt den Bauplan aller Objekte dieser Art (Substantiv, großgeschrieben).</span>
          </div>
          <div className="rounded-lg border border-sky-200 bg-sky-50/40 p-3 dark:border-sky-500/20 dark:bg-sky-500/5">
            <strong className="text-sky-800 dark:text-sky-300">2. Zustand / Attribute (Mitte):</strong>{' '}
            <span className="text-ink-700 dark:text-ink-300">Liste der Attribute mit Datentyp (<code className="font-mono">name: Typ</code>) — <strong>ohne</strong> konkrete Attributwerte!</span>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/5">
            <strong className="text-emerald-800 dark:text-emerald-300">3. Verhalten / Operationen (unten):</strong>{' '}
            <span className="text-ink-700 dark:text-ink-300">Methoden, die am Objekt ausgeführt werden können. Runde Klammern <code className="font-mono">()</code> sind Pflicht.</span>
          </div>
          <div className="rounded-lg border border-ink-200 bg-ink-50/70 p-3 font-mono text-[0.72rem] text-ink-800 dark:border-ink-700 dark:bg-ink-950/60 dark:text-ink-200">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">+</span> operationsName(
            <span className="text-amber-700 dark:text-amber-300">paramName: paramTyp</span>):{' '}
            <span className="text-violet-700 dark:text-violet-300">rückgabeTyp</span>
          </div>
        </div>
      </div>
    </div>
  )
}
