export function KiNeuronComparisonDiagram() {
  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Biologisches Vorbild vs. Künstliches Neuron (Gewichtete Summe)
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: KI_lang_v4_Druckfassung_1.pdf (Folien 8 &amp; 11–12)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 320"
          className="mx-auto w-full max-w-[760px]"
          role="img"
          aria-label="Vergleich zwischen biologischem Neuron und künstlichem Neuron mit Inputs, Gewichten 4, -2, 7, Bias -3 und gewichteter Summe"
        >
          <defs>
            <marker
              id="ki-arrow-1"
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

          {/* Left panel: Biologisches Neuron */}
          <rect
            x="10"
            y="12"
            width="325"
            height="296"
            rx="10"
            className="fill-ink-50/70 stroke-ink-200 dark:fill-ink-800/40 dark:stroke-ink-700"
            strokeWidth="1.4"
          />
          <text x="172" y="38" textAnchor="middle" className="fill-ink-900 text-xs font-bold dark:fill-white">
            1. Biologisches Neuron (Nervenzelle)
          </text>

          {/* Dendrites */}
          <g className="text-sky-600 dark:text-sky-400" stroke="currentColor" fill="none" strokeWidth="2">
            <path d="M 42,102 Q 68,118 88,136" />
            <path d="M 32,146 L 84,150" />
            <path d="M 42,194 Q 68,178 88,164" />
            <path d="M 52,118 L 62,96" />
            <path d="M 52,180 L 64,202" />
          </g>
          <text x="58" y="84" textAnchor="middle" className="fill-sky-700 text-[11px] font-semibold dark:fill-sky-300">
            Dendriten
          </text>
          <text x="58" y="218" textAnchor="middle" className="fill-ink-600 text-[10px] dark:fill-ink-400">
            (eingehende Impulse)
          </text>

          {/* Soma / Cell Body */}
          <circle
            cx="112"
            cy="150"
            r="28"
            className="fill-sky-50 stroke-sky-600 dark:fill-sky-500/15 dark:stroke-sky-400"
            strokeWidth="2"
          />
          <circle cx="112" cy="150" r="9" className="fill-sky-500/40 stroke-sky-700 dark:stroke-sky-300" strokeWidth="1.3" />
          <text x="112" y="194" textAnchor="middle" className="fill-ink-800 text-[11px] font-semibold dark:fill-ink-200">
            Zellkörper
          </text>

          {/* Axon with Myelin segments */}
          <line x1="140" y1="150" x2="262" y2="150" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" />
          <rect x="154" y="142" width="24" height="16" rx="6" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/25 dark:stroke-amber-400" strokeWidth="1.4" />
          <rect x="188" y="142" width="24" height="16" rx="6" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/25 dark:stroke-amber-400" strokeWidth="1.4" />
          <rect x="222" y="142" width="24" height="16" rx="6" className="fill-amber-100 stroke-amber-600 dark:fill-amber-500/25 dark:stroke-amber-400" strokeWidth="1.4" />
          <text x="200" y="128" textAnchor="middle" className="fill-amber-700 text-[11px] font-semibold dark:fill-amber-300">
            Axon (Myelinscheide)
          </text>

          {/* Axon terminals */}
          <g className="text-emerald-600 dark:text-emerald-400" stroke="currentColor" fill="none" strokeWidth="2">
            <path d="M 262,150 Q 282,132 302,124" />
            <path d="M 262,150 L 306,150" />
            <path d="M 262,150 Q 282,168 302,176" />
          </g>
          <text x="286" y="196" textAnchor="middle" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-300">
            Synapsen
          </text>

          {/* Bio info box */}
          <rect
            x="24"
            y="234"
            width="297"
            height="60"
            rx="8"
            className="fill-white stroke-ink-200 dark:fill-ink-900 dark:stroke-ink-700"
            strokeWidth="1.2"
          />
          <text x="172" y="254" textAnchor="middle" className="fill-ink-800 text-[11px] font-semibold dark:fill-ink-100">
            Summe der Impulse &gt; Schwellwert → Neuron „feuert“
          </text>
          <text x="172" y="274" textAnchor="middle" className="fill-ink-600 text-[10.5px] dark:fill-ink-400">
            Mensch: ca. 90 Mrd. Neuronen · Fadenwurm: 302 Neuronen
          </text>

          {/* Right panel: Kuenstliches Neuron */}
          <rect
            x="350"
            y="12"
            width="400"
            height="296"
            rx="10"
            className="fill-ink-50/70 stroke-ink-200 dark:fill-ink-800/40 dark:stroke-ink-700"
            strokeWidth="1.4"
          />
          <text x="550" y="38" textAnchor="middle" className="fill-ink-900 text-xs font-bold dark:fill-white">
            2. Künstliches Neuron (Folie 11 – Originalbeispiel)
          </text>

          {/* Bias */}
          <rect
            x="522"
            y="58"
            width="36"
            height="26"
            rx="5"
            className="fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400"
            strokeWidth="1.6"
          />
          <text x="540" y="75" textAnchor="middle" className="fill-amber-800 font-mono text-xs font-bold dark:fill-amber-200">
            -3
          </text>
          <text x="568" y="75" className="fill-ink-800 text-[11px] font-semibold dark:fill-ink-200">
            Bias (Schwellwert)
          </text>
          <line x1="540" y1="84" x2="540" y2="124" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="1.8" />

          {/* Inputs label */}
          <text x="382" y="76" textAnchor="middle" className="fill-ink-700 text-[11px] font-bold dark:fill-ink-300">
            Input
          </text>

          {/* Connections from inputs to neuron */}
          <line x1="398" y1="104" x2="512" y2="146" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="1.8" />
          <line x1="398" y1="154" x2="510" y2="154" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="1.8" />
          <line x1="398" y1="204" x2="512" y2="162" className="stroke-ink-500 dark:stroke-ink-400" strokeWidth="1.8" />

          {/* Input values */}
          <text x="382" y="108" textAnchor="middle" className="fill-sky-700 font-mono text-sm font-bold dark:fill-sky-300">0</text>
          <text x="382" y="158" textAnchor="middle" className="fill-sky-700 font-mono text-sm font-bold dark:fill-sky-300">1</text>
          <text x="382" y="208" textAnchor="middle" className="fill-sky-700 font-mono text-sm font-bold dark:fill-sky-300">1</text>

          {/* Weight boxes */}
          <rect x="444" y="110" width="32" height="24" rx="4" className="fill-white stroke-brand-600 dark:fill-ink-900 dark:stroke-brand-400" strokeWidth="1.6" />
          <text x="460" y="126" textAnchor="middle" className="fill-brand-700 font-mono text-xs font-bold dark:fill-brand-300">4</text>

          <rect x="444" y="142" width="32" height="24" rx="4" className="fill-white stroke-brand-600 dark:fill-ink-900 dark:stroke-brand-400" strokeWidth="1.6" />
          <text x="460" y="158" textAnchor="middle" className="fill-brand-700 font-mono text-xs font-bold dark:fill-brand-300">-2</text>

          <rect x="444" y="174" width="32" height="24" rx="4" className="fill-white stroke-brand-600 dark:fill-ink-900 dark:stroke-brand-400" strokeWidth="1.6" />
          <text x="460" y="190" textAnchor="middle" className="fill-brand-700 font-mono text-xs font-bold dark:fill-brand-300">7</text>

          <text x="460" y="216" textAnchor="middle" className="fill-ink-600 text-[10.5px] font-semibold dark:fill-ink-400">
            Gewichte
          </text>

          {/* Neuron circle */}
          <circle
            cx="540"
            cy="154"
            r="30"
            className="fill-brand-50 stroke-brand-600 dark:fill-brand-500/15 dark:stroke-brand-400"
            strokeWidth="2.2"
          />
          <text x="540" y="159" textAnchor="middle" className="fill-brand-800 font-mono text-base font-bold dark:fill-brand-200">
            Σ
          </text>

          {/* Output arrow */}
          <line
            x1="570"
            y1="154"
            x2="626"
            y2="154"
            className="text-emerald-600 dark:text-emerald-400"
            stroke="currentColor"
            strokeWidth="2.2"
            markerEnd="url(#ki-arrow-1)"
          />
          <text x="686" y="142" textAnchor="middle" className="fill-ink-900 text-[11px] font-bold dark:fill-white">
            Output
          </text>
          <text x="686" y="158" textAnchor="middle" className="fill-emerald-700 font-mono text-xs font-bold dark:fill-emerald-300">
            = 2 &gt; 0
          </text>
          <text x="686" y="174" textAnchor="middle" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-300">
            Neuron feuert
          </text>

          {/* Formula box */}
          <rect
            x="364"
            y="234"
            width="372"
            height="60"
            rx="8"
            className="fill-white stroke-ink-200 dark:fill-ink-900 dark:stroke-ink-700"
            strokeWidth="1.2"
          />
          <text x="550" y="253" textAnchor="middle" className="fill-ink-800 font-mono text-[11px] font-semibold dark:fill-ink-100">
            0·4 + 1·(-2) + 1·7 + (-3) = 2 &gt; 0 (feuert)
          </text>
          <text x="550" y="274" textAnchor="middle" className="fill-rose-700 font-mono text-[9.5px] font-semibold dark:fill-rose-300">
            Folie 12 (1,1,0): 1·4 + 1·(-2) + 0·7 + (-3) = -1 &lt; 0 (feuert nicht)
          </text>
        </svg>
      </div>
    </div>
  )
}
