import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'

export function JavaTypeConversionDiagram() {
  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Automatische Typkonvertierung (Widening)
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          C_TypKonvertierung.java
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3.5 text-center dark:border-sky-500/25 dark:bg-sky-500/10">
          <div className="text-[0.65rem] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">4 Byte · Ganzzahl</div>
          <div className="mt-1 font-mono text-lg font-bold text-ink-900 dark:text-white">int</div>
          <div className="mt-1 text-xs text-ink-600 dark:text-ink-300">Metapher: <strong>weinGlas</strong></div>
          <div className="mt-1 font-mono text-[0.7rem] text-ink-500 dark:text-ink-400">ca. −2 Mrd. bis +2 Mrd.</div>
        </div>

        <div className="flex flex-col items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400">
          <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
          <span className="text-[0.65rem] font-bold">automatisch</span>
        </div>

        <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-3.5 text-center dark:border-indigo-500/25 dark:bg-indigo-500/10">
          <div className="text-[0.65rem] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">8 Byte · Ganzzahl</div>
          <div className="mt-1 font-mono text-lg font-bold text-ink-900 dark:text-white">long</div>
          <div className="mt-1 text-xs text-ink-600 dark:text-ink-300">Metapher: <strong>weinFlasche</strong></div>
          <div className="mt-1 font-mono text-[0.7rem] text-ink-500 dark:text-ink-400">Literal mit L (z. B. 1000L)</div>
        </div>

        <div className="flex flex-col items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400">
          <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
          <span className="text-[0.65rem] font-bold">automatisch</span>
        </div>

        <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3.5 text-center dark:border-violet-500/25 dark:bg-violet-500/10">
          <div className="text-[0.65rem] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">8 Byte · Fließkomma</div>
          <div className="mt-1 font-mono text-lg font-bold text-ink-900 dark:text-white">double</div>
          <div className="mt-1 text-xs text-ink-600 dark:text-ink-300">Metapher: <strong>weinFass</strong></div>
          <div className="mt-1 font-mono text-[0.7rem] text-ink-500 dark:text-ink-400">16 Stellen Genauigkeit</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-xs dark:border-emerald-500/25 dark:bg-emerald-500/10">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div className="text-ink-700 dark:text-ink-200">
            <strong className="text-emerald-800 dark:text-emerald-300">Erlaubt:</strong>{' '}
            <code className="font-mono">weinFlasche = weinGlas;</code> und{' '}
            <code className="font-mono">weinFass = weinFlasche;</code> — der kleinere Wertebereich passt in den größeren.
          </div>
        </div>
        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50/50 p-3 text-xs dark:border-rose-500/25 dark:bg-rose-500/10">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <div className="text-ink-700 dark:text-ink-200">
            <strong className="text-rose-800 dark:text-rose-300">Compilerfehler:</strong>{' '}
            <code className="font-mono">weinGlas = weinFlasche;</code> — 8 Byte einer <code className="font-mono">long</code> passen nicht automatisch in 4 Byte einer <code className="font-mono">int</code>.
          </div>
        </div>
      </div>
    </div>
  )
}
