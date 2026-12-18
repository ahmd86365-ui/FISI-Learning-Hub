import { AlertTriangle, CheckCircle2, Code2, FileCode, Terminal } from 'lucide-react'

export function JavaSyntaxAnatomyDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <div className="flex items-center gap-2">
          <FileCode className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
            Anatomie eines Java-Programms
          </span>
        </div>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          C_EinProgramm.java
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Step 1: Klasse */}
        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3.5 dark:border-amber-500/20 dark:bg-amber-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              1. Klassenhülle
            </span>
            <Code2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <code className="block rounded bg-white p-2 font-mono text-xs font-bold text-amber-900 shadow-sm dark:bg-ink-950 dark:text-amber-200">
            public class C_EinProgramm &#123;
          </code>
          <ul className="mt-2.5 space-y-1 text-xs text-ink-600 dark:text-ink-300">
            <li>
              <strong className="text-ink-900 dark:text-white">public:</strong> Öffentlich für alle Klassen zugänglich.
            </li>
            <li>
              <strong className="text-ink-900 dark:text-white">class:</strong> Definiert eine neue Java-Klasse.
            </li>
            <li>
              <strong className="text-ink-900 dark:text-white">Bezeichner:</strong> Dateiname muss exakt übereinstimmen (<code className="font-mono text-amber-700 dark:text-amber-300">C_EinProgramm.java</code>).
            </li>
          </ul>
        </div>

        {/* Step 2: Main-Methode */}
        <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-500/20 dark:bg-indigo-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
              2. Hauptprogramm (Entry Point)
            </span>
            <Terminal className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <code className="block rounded bg-white p-2 font-mono text-xs font-bold text-indigo-900 shadow-sm dark:bg-ink-950 dark:text-indigo-200">
            public static void main(String[] args)
          </code>
          <ul className="mt-2.5 space-y-1 text-xs text-ink-600 dark:text-ink-300">
            <li>
              <strong className="text-ink-900 dark:text-white">static:</strong> Gehört zur Klasse; kein Objekt mit <code className="font-mono text-xs">new</code> erforderlich.
            </li>
            <li>
              <strong className="text-ink-900 dark:text-white">void:</strong> Liefert keinen Wert an das Betriebssystem zurück.
            </li>
            <li>
              <strong className="text-ink-900 dark:text-white">String[] args:</strong> Nimmt Parameter beim Start aus der Konsole entgegen.
            </li>
          </ul>
        </div>

        {/* Step 3: Ausgabebefehl */}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              3. Bildschirmausgabe & Semikolon
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <code className="block rounded bg-white p-2 font-mono text-xs font-bold text-emerald-900 shadow-sm dark:bg-ink-950 dark:text-emerald-200">
            System.out.println("Hello world!");
          </code>
          <ul className="mt-2.5 space-y-1 text-xs text-ink-600 dark:text-ink-300">
            <li>
              <strong className="text-ink-900 dark:text-white">System.out:</strong> Standard-Ausgabestrom auf die Konsole.
            </li>
            <li>
              <strong className="text-ink-900 dark:text-white">println():</strong> Schreibt Text und setzt einen Zeilenumbruch.
            </li>
            <li>
              <strong className="text-ink-900 dark:text-white">Semikolon (;):</strong> Schließt jede Java-Anweisung zwingend ab!
            </li>
          </ul>
        </div>
      </div>

      {/* Didactic Teacher Note */}
      <div className="flex items-start gap-3 rounded-lg border border-brand-200 bg-brand-50/40 p-3 text-xs text-brand-900 dark:border-brand-500/20 dark:bg-brand-500/5 dark:text-brand-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
        <div>
          <span className="font-bold">Dozenten-Regel zur Einrückung:</span> Nach jeder geöffneten geschweiften Klammer <code className="font-mono text-brand-700 dark:text-brand-300">&#123;</code> wird der Quellcode stets um <strong>3 Zeichen</strong> nach rechts eingerückt. Erst die zugehörige schließende Klammer <code className="font-mono text-brand-700 dark:text-brand-300">&#125;</code> rückt wieder um 3 Zeichen nach links.
        </div>
      </div>
    </div>
  )
}
