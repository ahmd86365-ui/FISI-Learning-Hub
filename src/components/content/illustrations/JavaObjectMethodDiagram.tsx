import { ArrowRight, Box, Cpu, Sparkles } from 'lucide-react'

export function JavaObjectMethodDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Objekt erzeugen &amp; Methoden mit Punktnotation aufrufen
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          b03_objekt
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3.5 dark:border-amber-500/20 dark:bg-amber-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              1. Deklaration (Referenzvariable)
            </span>
            <Cpu className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <code className="block break-words rounded bg-white p-2 font-mono text-[0.72rem] font-bold text-amber-900 shadow-sm dark:bg-ink-950 dark:text-amber-200">
            Taschenrechner meinRechner;
          </code>
          <p className="mt-2 text-xs text-ink-600 dark:text-ink-300">
            Legt eine Variable vom Referenztyp <code className="font-mono">Taschenrechner</code> an. Noch existiert kein Objekt.
          </p>
        </div>

        <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-500/20 dark:bg-indigo-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
              2. Erzeugung auf dem Heap (new)
            </span>
            <Box className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <code className="block break-words rounded bg-white p-2 font-mono text-[0.72rem] font-bold text-indigo-900 shadow-sm dark:bg-ink-950 dark:text-indigo-200">
            meinRechner = new Taschenrechner();
          </code>
          <p className="mt-2 text-xs text-ink-600 dark:text-ink-300">
            <code className="font-mono">new</code> erzeugt das Objekt im Arbeitsspeicher (<strong>Heap</strong>) und verknüpft es mit der Variablen.
          </p>
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              3. Aufruf &amp; Rückgabewert
            </span>
            <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <code className="block break-all rounded bg-white p-2 font-mono text-[0.72rem] font-bold text-emerald-900 shadow-sm dark:bg-ink-950 dark:text-emerald-200">
            q1 = meinRechner.quadriere(x);
          </code>
          <p className="mt-2 text-xs text-ink-600 dark:text-ink-300">
            <strong>Aktualparameter</strong> <code className="font-mono">x</code> geht hinein, der <strong>Rückgabewert</strong> wird links in <code className="font-mono">q1</code> gespeichert.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-ink-200 bg-ink-50/80 px-4 py-3 font-mono text-xs dark:border-ink-700 dark:bg-ink-950/60">
        <span className="rounded bg-emerald-100 px-2 py-1 font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">q1</span>
        <span className="text-ink-500">=</span>
        <span className="rounded bg-indigo-100 px-2 py-1 font-bold text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">meinRechner</span>
        <span className="font-bold text-ink-900 dark:text-white">.</span>
        <span className="rounded bg-brand-100 px-2 py-1 font-bold text-brand-800 dark:bg-brand-500/20 dark:text-brand-300">quadriere</span>
        <span className="text-ink-500">(</span>
        <span className="rounded bg-amber-100 px-2 py-1 font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">x</span>
        <span className="text-ink-500">);</span>
        <ArrowRight className="mx-1 h-3.5 w-3.5 text-ink-400" />
        <span className="font-sans text-ink-600 dark:text-ink-300">Zielvariable = Objekt . Operation ( Aktualparameter )</span>
      </div>
    </div>
  )
}
