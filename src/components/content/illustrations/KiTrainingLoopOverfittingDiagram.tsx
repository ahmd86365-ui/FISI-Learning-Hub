export function KiTrainingLoopOverfittingDiagram() {
  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Lernablauf (4 + 4 Schritte) &amp; Overfitting im Heizungsbeispiel
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: KI_lang_v4_Druckfassung_1.pdf (Folien 51–54)
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Left: Training loop (Folie 51) */}
        <div className="rounded-lg border border-ink-200 bg-ink-50/70 p-4 dark:border-ink-700 dark:bg-ink-800/50">
          <div className="mb-2 text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">
            Phase 1: Einmalig vorab (Schritte 1–4)
          </div>
          <ol className="mb-4 list-decimal space-y-1 pl-5 text-xs text-ink-800 dark:text-ink-200">
            <li>Trainingsdaten erstellen</li>
            <li>Fehlerfunktion bestimmen</li>
            <li>Steigungsfunktion (= Ableitung) ermitteln</li>
            <li>Zu erlernende Werte zufällig initialisieren</li>
          </ol>

          <div className="rounded-lg border-2 border-brand-500/60 bg-white p-3 dark:bg-ink-900">
            <div className="mb-1.5 text-xs font-bold text-brand-700 dark:text-brand-300">
              Phase 2: Wiederholen bis ausreichende Genauigkeit (5–8)
            </div>
            <ol start={5} className="list-decimal space-y-1 pl-5 text-xs text-ink-800 dark:text-ink-200">
              <li>Ist-Output berechnen</li>
              <li>Fehler berechnen</li>
              <li>Aktuelle Steigung berechnen</li>
              <li>Zu erlernende Werte verbessern (update)</li>
            </ol>
          </div>
        </div>

        {/* Right: Overfitting comparison (Folien 48, 53, 54) */}
        <div className="space-y-2.5 rounded-lg border border-ink-200 bg-ink-50/70 p-4 dark:border-ink-700 dark:bg-ink-800/50">
          <div className="text-xs font-bold uppercase tracking-wide text-ink-800 dark:text-ink-200">
            Test des gelernten Neurons (w = 2, b = −3)
          </div>
          <p className="font-mono text-[11px] text-ink-600 dark:text-ink-400">
            Formel: a = x · 2 + (−3) · Heizung an ab a ≥ 1
          </p>

          <div className="rounded-lg border border-emerald-300 bg-emerald-50/80 p-2.5 dark:border-emerald-500/40 dark:bg-emerald-500/10">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs font-bold text-emerald-800 dark:text-emerald-200">
              <span>Trainingsfall: x = 2 °C</span>
              <span className="font-mono">a = 2·2 − 3 = 1 ✓</span>
            </div>
            <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
              Stimmt exakt mit Soll-Output y = 1 überein.
            </p>
          </div>

          <div className="rounded-lg border border-rose-300 bg-rose-50/80 p-2.5 dark:border-rose-500/40 dark:bg-rose-500/10">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs font-bold text-rose-800 dark:text-rose-200">
              <span>Neuer Test (Folie 53): x = 1 °C</span>
              <span className="font-mono">a = 1·2 − 3 = −1 ✗</span>
            </div>
            <p className="mt-1 text-[11px] text-rose-700 dark:text-rose-300">
              Keine Heizung bei 1 °C → viel zu kalt!
            </p>
          </div>

          <div className="rounded-lg border border-rose-300 bg-rose-50/80 p-2.5 dark:border-rose-500/40 dark:bg-rose-500/10">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs font-bold text-rose-800 dark:text-rose-200">
              <span>Neuer Test (Folie 54): x = 20 °C</span>
              <span className="font-mono">a = 20·2 − 3 = 37 ✗</span>
            </div>
            <p className="mt-1 text-[11px] text-rose-700 dark:text-rose-300">
              Heizung heizt bei 20 °C → viel zu warm!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
