import { Cpu, FileCode2, Play, Zap, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react'

export function CompilerVsInterpreterComparison() {
  return (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Compiler Card */}
        <div className="flex flex-col rounded-xl border border-brand-200 bg-gradient-to-b from-brand-50/50 to-white p-5 shadow-sm dark:border-brand-500/20 dark:from-brand-500/10 dark:to-ink-900">
          <div className="flex items-center justify-between border-b border-brand-100 pb-3 dark:border-brand-500/20">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <h4 className="font-bold text-ink-900 dark:text-white">Compiler</h4>
                <p className="text-xs text-ink-500 dark:text-ink-400">z. B. C, C++, Rust, Go</p>
              </div>
            </div>
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">
              Ahead-of-Time (Vorab)
            </span>
          </div>

          {/* Pipeline flow */}
          <div className="my-5 flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div className="flex flex-col items-center rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-center dark:border-amber-500/30 dark:bg-amber-500/10">
              <FileCode2 className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <span className="mt-1 font-mono text-xs font-semibold text-ink-800 dark:text-ink-200">Prog.cob / .cpp</span>
              <span className="text-[0.65rem] text-ink-500 dark:text-ink-400">Quellcode</span>
            </div>

            <div className="text-brand-500 dark:text-brand-400 font-bold">➔</div>

            <div className="flex flex-col items-center rounded-lg border border-brand-300 bg-brand-100/70 px-3 py-2 text-center dark:border-brand-500/40 dark:bg-brand-500/20">
              <Zap className="h-5 w-5 text-brand-700 dark:text-brand-300" />
              <span className="mt-1 text-xs font-bold text-brand-900 dark:text-brand-100">Compiler</span>
              <span className="text-[0.65rem] text-brand-700 dark:text-brand-300">1 Befehl = n Maschinenbefehle</span>
            </div>

            <div className="text-brand-500 dark:text-brand-400 font-bold">➔</div>

            <div className="flex flex-col items-center rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <Cpu className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <span className="mt-1 font-mono text-xs font-semibold text-ink-800 dark:text-ink-200">Prog.exe</span>
              <span className="text-[0.65rem] text-emerald-700 dark:text-emerald-300">Direkt für CPU</span>
            </div>
          </div>

          <ul className="mt-auto space-y-2 border-t border-ink-100 pt-3 text-xs text-ink-600 dark:border-ink-800 dark:text-ink-300">
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span><strong>Maximale Ausführungsgeschwindigkeit:</strong> Code liegt fertig in Maschinensprache vor.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span><strong>Eigenständige Datei:</strong> Läuft ohne Entwicklungsumgebung auf dem Zielsystem.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span><strong>Plattformgebunden:</strong> Ein für x86-Windows kompilierter Code läuft nicht auf ARM-Linux.</span>
            </li>
          </ul>
        </div>

        {/* Interpreter Card */}
        <div className="flex flex-col rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50/50 to-white p-5 shadow-sm dark:border-teal-500/20 dark:from-teal-500/10 dark:to-ink-900">
          <div className="flex items-center justify-between border-b border-teal-100 pb-3 dark:border-teal-500/20">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-sm">
                <RefreshCw className="h-4 w-4" />
              </span>
              <div>
                <h4 className="font-bold text-ink-900 dark:text-white">Interpreter</h4>
                <p className="text-xs text-ink-500 dark:text-ink-400">z. B. Python, JavaScript, PHP, BASIC</p>
              </div>
            </div>
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-800 dark:bg-teal-500/20 dark:text-teal-300">
              Just-in-Time / Zeile für Zeile
            </span>
          </div>

          {/* Pipeline flow */}
          <div className="my-5 flex flex-col items-center justify-between gap-2 sm:flex-row">
            <div className="flex flex-col items-center rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-center dark:border-amber-500/30 dark:bg-amber-500/10">
              <FileCode2 className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <span className="mt-1 font-mono text-xs font-semibold text-ink-800 dark:text-ink-200">Prog.bas / .py</span>
              <span className="text-[0.65rem] text-ink-500 dark:text-ink-400">Quellcode</span>
            </div>

            <div className="text-teal-500 dark:text-teal-400 font-bold">➔</div>

            <div className="flex flex-col items-center rounded-lg border border-teal-300 bg-teal-100/70 px-3 py-2 text-center dark:border-teal-500/40 dark:bg-teal-500/20">
              <Play className="h-5 w-5 text-teal-700 dark:text-teal-300" />
              <span className="mt-1 text-xs font-bold text-teal-900 dark:text-teal-100">Interpreter</span>
              <span className="text-[0.65rem] text-teal-700 dark:text-teal-300">Kommando: "BASIC Prog"</span>
            </div>

            <div className="text-teal-500 dark:text-teal-400 font-bold">➔</div>

            <div className="flex flex-col items-center rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <Cpu className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <span className="mt-1 font-mono text-xs font-semibold text-ink-800 dark:text-ink-200">CPU (Live)</span>
              <span className="text-[0.65rem] text-emerald-700 dark:text-emerald-300">Keine .exe gespeichert</span>
            </div>
          </div>

          <ul className="mt-auto space-y-2 border-t border-ink-100 pt-3 text-xs text-ink-600 dark:border-ink-800 dark:text-ink-300">
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span><strong>Schnelles Testen & Prototyping:</strong> Keine Wartezeit für Build- oder Link-Prozesse.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span><strong>Langsamer bei Schleifen:</strong> Code wird bei jeder Ausführung neu analysiert und übersetzt.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span><strong>Laufzeitabhängig:</strong> Das Zielsystem muss zwingend den Interpreter installiert haben.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Comparison Matrix Table */}
      <div className="overflow-hidden rounded-xl border border-ink-200 bg-white text-xs dark:border-ink-800 dark:bg-ink-900">
        <div className="border-b border-ink-100 bg-ink-50 px-4 py-2.5 font-semibold text-ink-800 dark:border-ink-800 dark:bg-ink-800/50 dark:text-ink-200">
          Direkter Vergleich: Compiler vs. Interpreter
        </div>
        <div className="grid grid-cols-3 divide-x divide-ink-100 border-b border-ink-100 p-3 font-semibold text-ink-700 dark:divide-ink-800 dark:border-ink-800 dark:text-ink-200">
          <div>Kriterium</div>
          <div className="text-brand-600 dark:text-brand-400">Compiler</div>
          <div className="text-teal-600 dark:text-teal-400">Interpreter</div>
        </div>
        <div className="divide-y divide-ink-100 text-ink-600 dark:divide-ink-800 dark:text-ink-300">
          <div className="grid grid-cols-3 divide-x divide-ink-100 p-3 dark:divide-ink-800">
            <span className="font-medium text-ink-800 dark:text-ink-100">Übersetzungszeitpunkt</span>
            <span>Vorab (Ahead of Time) als geschlossener Block</span>
            <span>Zur Laufzeit (Just in Time), Anweisung für Anweisung</span>
          </div>
          <div className="grid grid-cols-3 divide-x divide-ink-100 p-3 dark:divide-ink-800">
            <span className="font-medium text-ink-800 dark:text-ink-100">Dateiausgabe</span>
            <span>Erzeugt eigenständiges Kompilat (z. B. <code>Prog.exe</code>)</span>
            <span>Keine eigenständige Maschinencode-Datei</span>
          </div>
          <div className="grid grid-cols-3 divide-x divide-ink-100 p-3 dark:divide-ink-800">
            <span className="font-medium text-ink-800 dark:text-ink-100">Ausführungsgeschwindigkeit</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">Sehr schnell (CPU führt nativen Code aus)</span>
            <span className="text-amber-600 dark:text-amber-400">Langsamer (Übersetzungs-Overhead bei jeder Zeile)</span>
          </div>
          <div className="grid grid-cols-3 divide-x divide-ink-100 p-3 dark:divide-ink-800">
            <span className="font-medium text-ink-800 dark:text-ink-100">Zielumgebung</span>
            <span>Läuft autonom ohne Compiler auf passender CPU</span>
            <span>Benötigt installierten Interpreter auf dem Zielsystem</span>
          </div>
        </div>
      </div>
    </div>
  )
}
