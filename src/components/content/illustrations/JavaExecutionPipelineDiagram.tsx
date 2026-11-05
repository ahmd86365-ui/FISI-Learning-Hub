import { ArrowRight, Box, Code2, Cpu, Globe2, Layers, Terminal } from 'lucide-react'

export function JavaExecutionPipelineDiagram() {
  return (
    <div className="w-full space-y-6">
      {/* Terminal Command Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-ink-900 p-3 text-xs text-ink-200 dark:bg-black/50">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-amber-400" />
          <span className="font-mono text-amber-400">Schritt 1 (Kompilieren):</span>
          <code className="rounded bg-ink-800 px-2 py-0.5 font-mono text-white">javac Prog.java</code>
        </div>
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-teal-400" />
          <span className="font-mono text-teal-400">Schritt 2 (Ausführen):</span>
          <code className="rounded bg-ink-800 px-2 py-0.5 font-mono text-white">java Prog</code>
        </div>
      </div>

      {/* Main Flow Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {/* Step 1: Editor & Quellcode */}
        <div className="flex flex-col rounded-xl border border-amber-200 bg-amber-50/60 p-4 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-amber-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-amber-900 dark:bg-amber-500/30 dark:text-amber-200">
              1. Quellcode
            </span>
            <Code2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Prog.java</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Editor / Menschlich lesbar</p>

          <div className="mt-3 rounded-lg border border-amber-300 bg-white p-2.5 font-mono text-[0.7rem] text-ink-700 dark:border-amber-500/30 dark:bg-ink-950 dark:text-ink-300">
            <p className="text-amber-600 dark:text-amber-400 font-semibold">class Prog &#123;</p>
            <p className="pl-2">public static void...</p>
            <p className="pl-4">System.out.println...</p>
            <p className="text-amber-600 dark:text-amber-400 font-semibold">&#125;</p>
          </div>
          <span className="mt-2 text-[0.65rem] text-ink-400 dark:text-ink-500">Ursprünglicher Quelltext</span>
        </div>

        {/* Step 2: Java Compiler & Bytecode */}
        <div className="flex flex-col rounded-xl border border-brand-200 bg-brand-50/60 p-4 shadow-sm dark:border-brand-500/20 dark:bg-brand-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-brand-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-brand-900 dark:bg-brand-500/30 dark:text-brand-200">
              2. Compiler (javac)
            </span>
            <Layers className="h-4 w-4 text-brand-600 dark:text-brand-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Prog.class</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Bytecode</p>

          <div className="mt-3 rounded-lg border border-brand-300 bg-white p-2.5 font-mono text-[0.7rem] text-ink-700 dark:border-brand-500/30 dark:bg-ink-950 dark:text-ink-300">
            <div className="flex items-center gap-1.5 text-xs font-bold text-brand-700 dark:text-brand-300">
              <Globe2 className="h-3.5 w-3.5" />
              Plattformunabhängig
            </div>
            <p className="mt-1 text-[0.65rem] text-ink-500 dark:text-ink-400">Virtueller Maschinencode für die JVM</p>
            <p className="mt-1 font-mono text-[0.65rem] text-brand-600 dark:text-brand-400">CA FE BA BE (Magic Number)</p>
          </div>
          <span className="mt-2 text-[0.65rem] text-ink-400 dark:text-ink-500">Plattformunabhängiger Zwischencode</span>
        </div>

        {/* Step 3: Java Virtual Machine & Libraries */}
        <div className="flex flex-col rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 shadow-sm dark:border-indigo-500/20 dark:bg-indigo-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-indigo-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-indigo-900 dark:bg-indigo-500/30 dark:text-indigo-200">
              3. Runtime (java)
            </span>
            <Box className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Virtual Machine (JVM)</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Software-Prozessor</p>

          <div className="mt-3 space-y-2">
            <div className="rounded-lg border border-indigo-300 bg-white p-2 text-center dark:border-indigo-500/30 dark:bg-ink-950">
              <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">+ rt.jar / Module</span>
              <p className="text-[0.65rem] text-ink-400">Klassenbibliothek</p>
            </div>
            <div className="rounded-lg bg-indigo-100/70 p-2 text-center text-xs text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-200">
              <span className="font-bold">Übersetzt Live</span>
              <p className="text-[0.65rem]">in systemspezifische Befehle</p>
            </div>
          </div>
          <span className="mt-2 text-[0.65rem] text-ink-400 dark:text-ink-500">Laufzeitumgebung / Virtuelle CPU</span>
        </div>

        {/* Step 4: Real CPU Execution */}
        <div className="flex flex-col rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-emerald-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-emerald-900 dark:bg-emerald-500/30 dark:text-emerald-200">
              4. Reale Hardware
            </span>
            <Cpu className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Prozessor (CPU)</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Führt Maschinencode aus</p>

          <div className="mt-3 flex flex-1 flex-col items-center justify-center rounded-lg border border-emerald-300 bg-white p-2.5 text-center dark:border-emerald-500/30 dark:bg-ink-950">
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[0.7rem] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              führt aus
            </span>
            <p className="mt-1 font-mono text-[0.65rem] text-emerald-700 dark:text-emerald-400">
              01010001 00110111
            </p>
            <p className="text-[0.65rem] text-ink-500 dark:text-ink-400">Einige Maschinenbefehle</p>
          </div>
          <span className="mt-2 text-[0.65rem] text-ink-400 dark:text-ink-500">Physischer Prozessor</span>
        </div>
      </div>

      {/* Summary Highlight Box */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-gradient-to-r from-brand-50/50 via-indigo-50/40 to-emerald-50/50 p-4 text-center sm:flex-row sm:text-left dark:border-indigo-500/20 dark:from-brand-500/5 dark:via-indigo-500/5 dark:to-emerald-500/5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm">
            <Globe2 className="h-5 w-5" />
          </span>
          <div>
            <h5 className="text-sm font-bold text-ink-900 dark:text-white">
              Das Java-Kernprinzip: „Write Once, Run Anywhere“
            </h5>
            <p className="text-xs text-ink-600 dark:text-ink-300">
              Der Entwickler erzeugt einmalig mit <code className="font-mono text-brand-700 dark:text-brand-300">javac</code> die Datei <code className="font-mono">Prog.class</code>. Dieselbe Datei läuft unverändert auf Windows, Linux, macOS und Android – solange eine JVM für dieses Betriebssystem existiert.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-brand-700 dark:text-brand-300">
          <span>Prog.java</span>
          <ArrowRight className="h-3 w-3" />
          <span>Prog.class</span>
          <ArrowRight className="h-3 w-3" />
          <span>JVM</span>
          <ArrowRight className="h-3 w-3" />
          <span className="text-emerald-600 dark:text-emerald-400">CPU</span>
        </div>
      </div>
    </div>
  )
}
