import { Repeat, RotateCw } from 'lucide-react'

export function JavaLoopFlowDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Schleifen im Vergleich: for (Zählschleife) vs. while (kopfgesteuert)
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          b05_kontrollstruktur
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* for-Schleife */}
        <div className="space-y-3 rounded-lg border border-brand-200 bg-brand-50/40 p-4 dark:border-brand-500/25 dark:bg-brand-500/5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
            <Repeat className="h-4 w-4" /> for-Schleife (bekannte Wiederholungszahl)
          </div>
          <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap rounded bg-white px-2.5 py-2.5 font-mono text-[0.72rem] shadow-sm dark:bg-ink-950">
            <span className="font-bold text-ink-900 dark:text-white">for (</span>
            <span className="rounded bg-sky-100 px-1.5 py-0.5 font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-300">int i = 1;</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">i &lt;= 13;</span>
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">i++</span>
            <span className="font-bold text-ink-900 dark:text-white">)</span>
          </div>
          <ol className="space-y-1.5 text-xs text-ink-700 dark:text-ink-300">
            <li><strong className="text-sky-700 dark:text-sky-300">1. Startwert:</strong> Zählvariable <code className="font-mono">i</code> einmalig deklarieren &amp; initialisieren.</li>
            <li><strong className="text-amber-700 dark:text-amber-300">2. Bedingung:</strong> Vor jedem Durchlauf prüfen — solange <code className="font-mono">true</code>, läuft der Block.</li>
            <li><strong className="text-emerald-700 dark:text-emerald-300">3. Schrittweite:</strong> Nach jedem Durchlauf <code className="font-mono">i</code> verändern (z. B. <code className="font-mono">i++</code>).</li>
          </ol>
        </div>

        {/* while-Schleife */}
        <div className="space-y-3 rounded-lg border border-teal-200 bg-teal-50/40 p-4 dark:border-teal-500/25 dark:bg-teal-500/5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            <RotateCw className="h-4 w-4" /> while-Schleife (ereignis- / bedingungsgesteuert)
          </div>
          <div className="rounded bg-white p-2.5 font-mono text-xs shadow-sm dark:bg-ink-950">
            <span className="font-bold text-ink-900 dark:text-white">while ( </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">eingabeZahl != 4711</span>
            <span className="font-bold text-ink-900 dark:text-white"> )</span>
          </div>
          <ul className="space-y-1.5 text-xs text-ink-700 dark:text-ink-300">
            <li><strong>Kopfgesteuert:</strong> Bedingung (<code className="font-mono">boolean</code>) wird <em>vor</em> jedem Durchlauf geprüft.</li>
            <li><strong>0 bis n Durchläufe:</strong> Ist die Bedingung sofort <code className="font-mono">false</code>, wird der Rumpf kein einziges Mal ausgeführt.</li>
            <li><strong>Abbruch sichern:</strong> Im Rumpf muss sich die Prüfvariable ändern (z. B. neue PIN einlesen), sonst Endlosschleife!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
