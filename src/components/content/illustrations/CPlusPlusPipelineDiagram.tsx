import { ArrowRight, Code, Cpu, Database, FileCode, FileText, Layers, Terminal } from 'lucide-react'

export function CPlusPlusPipelineDiagram() {
  return (
    <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-ink-900 p-3 text-xs text-ink-200 dark:bg-black/40">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-emerald-400">Kommando 1 (Build):</span>
          <code className="rounded bg-ink-800 px-2 py-0.5 font-mono text-white">bcc32 Prog.cpp</code>
        </div>
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-brand-400" />
          <span className="font-mono text-brand-400">Kommando 2 (Start):</span>
          <code className="rounded bg-ink-800 px-2 py-0.5 font-mono text-white">Prog</code>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Stage 1: Editor */}
        <div className="flex flex-col rounded-xl border border-amber-200 bg-amber-50/50 p-4 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-amber-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-amber-900 dark:bg-amber-500/30 dark:text-amber-200">
              Stufe 1
            </span>
            <Code className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Editor</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Entwickler tippt Quelltext</p>

          <div className="mt-3 rounded-lg border border-amber-300 bg-white p-2.5 dark:border-amber-500/30 dark:bg-ink-900">
            <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
              <FileCode className="h-3.5 w-3.5" />
              Prog.cpp
            </div>
            <p className="mt-1 text-[0.65rem] text-ink-500 dark:text-ink-400">Quellcode</p>
            <p className="mt-1 font-mono text-[0.65rem] text-ink-400">#include &lt;iostream&gt;</p>
          </div>
        </div>

        {/* Stage 2: Präprozessor */}
        <div className="flex flex-col rounded-xl border border-sky-200 bg-sky-50/50 p-4 shadow-sm dark:border-sky-500/20 dark:bg-sky-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-sky-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-sky-900 dark:bg-sky-500/30 dark:text-sky-200">
              Stufe 2
            </span>
            <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Präprozessor</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Bindet Header ein (iostream.h)</p>

          <div className="mt-3 rounded-lg border border-sky-300 bg-white p-2.5 dark:border-sky-500/30 dark:bg-ink-900">
            <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
              <FileCode className="h-3.5 w-3.5" />
              Prog.i
            </div>
            <p className="mt-1 text-[0.65rem] text-ink-500 dark:text-ink-400">Reiner Quellcode ohne # Direktiven</p>
            <p className="mt-1 text-[0.65rem] text-sky-600 dark:text-sky-400">Vorverarbeiteter Quelltext</p>
          </div>
        </div>

        {/* Stage 3: Compiler */}
        <div className="flex flex-col rounded-xl border border-brand-200 bg-brand-50/50 p-4 shadow-sm dark:border-brand-500/20 dark:bg-brand-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-brand-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-brand-900 dark:bg-brand-500/30 dark:text-brand-200">
              Stufe 3
            </span>
            <Layers className="h-4 w-4 text-brand-600 dark:text-brand-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Compiler</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Übersetzt in CPU-Befehle</p>

          <div className="mt-3 rounded-lg border border-brand-300 bg-white p-2.5 dark:border-brand-500/30 dark:bg-ink-900">
            <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-brand-700 dark:text-brand-300">
              <FileCode className="h-3.5 w-3.5" />
              Prog.obj
            </div>
            <p className="mt-1 text-[0.65rem] text-ink-500 dark:text-ink-400">Objektcode</p>
            <p className="mt-1 font-mono text-[0.65rem] text-ink-400">01010001 00110111...</p>
          </div>
        </div>

        {/* Stage 4: Linker */}
        <div className="flex flex-col rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 shadow-sm dark:border-indigo-500/20 dark:bg-indigo-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-indigo-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-indigo-900 dark:bg-indigo-500/30 dark:text-indigo-200">
              Stufe 4
            </span>
            <Database className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Linker</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Verknüpft mit Bibliotheken (xxx.lib)</p>

          <div className="mt-3 rounded-lg border border-indigo-300 bg-white p-2.5 dark:border-indigo-500/30 dark:bg-ink-900">
            <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <FileCode className="h-3.5 w-3.5" />
              Prog.exe
            </div>
            <p className="mt-1 text-[0.65rem] text-ink-500 dark:text-ink-400">Fertiger Maschinencode</p>
            <p className="mt-1 text-[0.65rem] text-indigo-600 dark:text-indigo-400">Ausführbare Datei</p>
          </div>
        </div>

        {/* Stage 5: Prozessor */}
        <div className="flex flex-col rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-500/5 sm:col-span-2 lg:col-span-1">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-emerald-200 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-emerald-900 dark:bg-emerald-500/30 dark:text-emerald-200">
              Hardware
            </span>
            <Cpu className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h4 className="font-bold text-ink-900 dark:text-white">Prozessor (CPU)</h4>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">Führt Maschinencode aus</p>

          <div className="mt-3 flex flex-1 flex-col items-center justify-center rounded-lg border border-emerald-300 bg-white p-2.5 text-center dark:border-emerald-500/30 dark:bg-ink-900">
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[0.7rem] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              führt aus
            </span>
            <span className="mt-1 font-mono text-[0.65rem] text-emerald-700 dark:text-emerald-400">
              11001101 00100000
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1 text-xs text-ink-400 dark:text-ink-500">
        <span>Prog.cpp (Quellcode)</span>
        <ArrowRight className="h-3 w-3" />
        <span>Prog.i (Präprozessiert)</span>
        <ArrowRight className="h-3 w-3" />
        <span>Prog.obj (Objektcode)</span>
        <ArrowRight className="h-3 w-3" />
        <span className="font-semibold text-emerald-600 dark:text-emerald-400">Prog.exe (Maschinencode)</span>
      </div>
    </div>
  )
}
