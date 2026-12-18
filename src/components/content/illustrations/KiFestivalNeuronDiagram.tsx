export function KiFestivalNeuronDiagram() {
  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Übungsaufgabe „Festival“ – Entscheidungs-Neuron (mögliche Lösung)
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: KI_lang_v4_Druckfassung_1.pdf (Folien 14–16)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 740 270"
          className="mx-auto w-full max-w-[740px]"
          role="img"
          aria-label="Festival-Neuron mit den Eingängen Wetter x1, Bus x2, Freund x3, den Gewichten 6, 4, 2 und dem festen Bias -5"
        >
          <defs>
            <marker
              id="ki-arrow-fest"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M1,1.5 L8.5,5 L1,8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </marker>
          </defs>

          {/* Header labels */}
          <text x="86" y="30" textAnchor="middle" className="fill-ink-600 text-xs font-bold dark:fill-ink-300">
            Input (0 = nein, 1 = ja)
          </text>

          {/* Bias box */}
          <rect
            x="338"
            y="24"
            width="44"
            height="30"
            rx="6"
            className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400"
            strokeWidth="1.8"
          />
          <text x="360" y="44" textAnchor="middle" className="fill-amber-800 font-mono text-sm font-bold dark:fill-amber-200">
            -5
          </text>
          <text x="394" y="43" className="fill-ink-800 text-xs font-semibold dark:fill-ink-200">
            Bias (Schwellwert) steht fest
          </text>
          <line x1="360" y1="54" x2="360" y2="102" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="2" />

          {/* Input labels */}
          <rect x="20" y="64" width="132" height="32" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40" strokeWidth="1.3" />
          <text x="86" y="84" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-white">
            Wetter (x₁)
          </text>

          <rect x="20" y="122" width="132" height="32" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40" strokeWidth="1.3" />
          <text x="86" y="142" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-ink-100">
            Busverbindung (x₂)
          </text>

          <rect x="20" y="180" width="132" height="32" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-500/10 dark:stroke-sky-500/40" strokeWidth="1.3" />
          <text x="86" y="200" textAnchor="middle" className="fill-ink-900 text-xs font-semibold dark:fill-ink-100">
            Freund (x₃)
          </text>

          {/* Lines to neuron */}
          <line x1="152" y1="80" x2="328" y2="128" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="2" />
          <line x1="152" y1="138" x2="324" y2="138" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="2" />
          <line x1="152" y1="196" x2="328" y2="148" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="2" />

          {/* Weight boxes (official solution w1=6, w2=4, w3=2) */}
          <rect x="220" y="88" width="44" height="28" rx="5" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/25 dark:stroke-amber-400" strokeWidth="1.8" />
          <text x="242" y="106" textAnchor="middle" className="fill-ink-900 font-mono text-xs font-bold dark:fill-white">w₁=6</text>

          <rect x="220" y="124" width="44" height="28" rx="5" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/25 dark:stroke-amber-400" strokeWidth="1.8" />
          <text x="242" y="142" textAnchor="middle" className="fill-ink-900 font-mono text-xs font-bold dark:fill-white">w₂=4</text>

          <rect x="220" y="160" width="44" height="28" rx="5" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/25 dark:stroke-amber-400" strokeWidth="1.8" />
          <text x="242" y="178" textAnchor="middle" className="fill-ink-900 font-mono text-xs font-bold dark:fill-white">w₃=2</text>

          <text x="242" y="212" textAnchor="middle" className="fill-ink-600 text-[11px] font-semibold dark:fill-ink-400">
            Gewichte (Folie 16)
          </text>

          {/* Neuron circle */}
          <circle
            cx="360"
            cy="138"
            r="34"
            className="fill-brand-50 stroke-brand-600 dark:fill-brand-500/15 dark:stroke-brand-400"
            strokeWidth="2.4"
          />
          <text x="360" y="144" textAnchor="middle" className="fill-brand-800 font-mono text-lg font-bold dark:fill-brand-200">
            Σ
          </text>

          {/* Output arrow */}
          <line
            x1="394"
            y1="138"
            x2="462"
            y2="138"
            className="text-emerald-600 dark:text-emerald-400"
            stroke="currentColor"
            strokeWidth="2.4"
            markerEnd="url(#ki-arrow-fest)"
          />

          {/* Decision card */}
          <rect
            x="472"
            y="84"
            width="248"
            height="112"
            rx="10"
            className="fill-ink-50 stroke-ink-200 dark:fill-ink-800/60 dark:stroke-ink-700"
            strokeWidth="1.5"
          />
          <text x="596" y="108" textAnchor="middle" className="fill-ink-900 text-xs font-bold dark:fill-white">
            Output (Aktivierungswert)
          </text>
          <text x="596" y="128" textAnchor="middle" className="fill-ink-700 font-mono text-[11px] dark:fill-ink-300">
            a = 6·x₁ + 4·x₂ + 2·x₃ - 5
          </text>
          <text x="596" y="154" textAnchor="middle" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">
            Output &gt; 0 → Festival besuchen
          </text>
          <text x="596" y="176" textAnchor="middle" className="fill-rose-700 text-xs font-bold dark:fill-rose-300">
            Output ≤ 0 → zu Hause bleiben
          </text>

          {/* Bottom rule note */}
          <text x="370" y="248" textAnchor="middle" className="fill-ink-600 text-[11px] dark:fill-ink-400">
            Regel: Wetter gut (6 - 5 = 1 &gt; 0) ODER Bus + Freund (4 + 2 - 5 = 1 &gt; 0) → hingehen; sonst ≤ 0.
          </text>
        </svg>
      </div>
    </div>
  )
}
