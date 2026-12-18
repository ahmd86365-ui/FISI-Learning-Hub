export function KiErrorParabolaDiagram() {
  // C(w) = 0.5 * (1 - (2w - 3))^2 = 0.5 * (4 - 2w)^2 = 2 * (w - 2)^2
  // Domain w in [-2, 6], C(w) in [0, 32]
  const mapX = (w: number) => 80 + ((w - -2) / 8) * 580
  const mapY = (c: number) => 255 - (c / 35) * 205

  const pts: string[] = []
  for (let i = 0; i <= 64; i++) {
    const w = -2 + (8 * i) / 64
    const c = 2 * (w - 2) * (w - 2)
    pts.push(`${mapX(w).toFixed(1)},${mapY(c).toFixed(1)}`)
  }

  const w0 = 5
  const c0 = 2 * (w0 - 2) * (w0 - 2) // 18
  const w1 = 4.4
  const c1 = 2 * (w1 - 2) * (w1 - 2) // 11.52
  const wOpt = 2

  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Fehlerfunktion C(w) = (y − a)² · 0,5 &amp; Abstieg zum Minimum
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: KI_lang_v4_Druckfassung_1.pdf (Folien 32–45)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 740 310"
          className="mx-auto w-full max-w-[740px]"
          role="img"
          aria-label="Quadratische Fehlerfunktion C(w) als Parabel mit Startpunkt w=5 (Fehler 18, Steigung 12), Update nach w=4,4 (Steigung 9,6) und Minimum bei w=2"
        >
          <defs>
            <marker
              id="ki-parabola-arrow"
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

          {/* Horizontal grid lines */}
          {[0, 5, 10, 15, 20, 25, 30, 35].map((c) => (
            <g key={c}>
              <line
                x1={mapX(-2)}
                y1={mapY(c)}
                x2={mapX(6)}
                y2={mapY(c)}
                className="stroke-ink-200 dark:stroke-ink-800"
                strokeWidth="1"
              />
              <text
                x={mapX(-2) - 10}
                y={mapY(c) + 4}
                textAnchor="end"
                className="fill-ink-500 font-mono text-[10.5px] dark:fill-ink-400"
              >
                {c}
              </text>
            </g>
          ))}

          {/* Vertical grid lines */}
          {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((w) => (
            <g key={w}>
              <line
                x1={mapX(w)}
                y1={mapY(0)}
                x2={mapX(w)}
                y2={mapY(35)}
                className="stroke-ink-200 dark:stroke-ink-800"
                strokeWidth="1"
              />
              <text
                x={mapX(w)}
                y={mapY(0) + 18}
                textAnchor="middle"
                className="fill-ink-600 font-mono text-[11px] font-semibold dark:fill-ink-300"
              >
                {w}
              </text>
            </g>
          ))}

          {/* Axes */}
          <line x1={mapX(-2)} y1={mapY(0)} x2={mapX(6)} y2={mapY(0)} className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.8" />
          <line x1={mapX(-2)} y1={mapY(0)} x2={mapX(-2)} y2={mapY(35)} className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.8" />

          {/* Axis labels */}
          <text x="370" y="298" textAnchor="middle" className="fill-ink-800 text-xs font-bold dark:fill-ink-200">
            Gewicht w
          </text>
          <text
            x="24"
            y="152"
            textAnchor="middle"
            transform="rotate(-90 24 152)"
            className="fill-ink-800 text-xs font-bold dark:fill-ink-200"
          >
            Fehler c
          </text>

          {/* Parabola curve */}
          <polyline
            points={pts.join(' ')}
            fill="none"
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth="3"
          />

          {/* Optimum w = 2 */}
          <circle cx={mapX(wOpt)} cy={mapY(0)} r="6" className="fill-emerald-500 stroke-white dark:stroke-ink-900" strokeWidth="2" />
          <text x={mapX(wOpt)} y={mapY(0) - 14} textAnchor="middle" className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">
            Minimum: w = 2 (c = 0)
          </text>

          {/* Start point w = 5 */}
          <line x1={mapX(w0)} y1={mapY(0)} x2={mapX(w0)} y2={mapY(c0)} className="stroke-rose-500/60" strokeDasharray="4 3" strokeWidth="1.4" />
          <circle cx={mapX(w0)} cy={mapY(c0)} r="6.5" className="fill-rose-500 stroke-white dark:stroke-ink-900" strokeWidth="2" />

          {/* Slope sign at w = 5 */}
          <line x1={mapX(w0)} y1={mapY(c0) - 7} x2={mapX(w0)} y2={mapY(c0) - 36} className="stroke-ink-600 dark:stroke-ink-300" strokeWidth="1.8" />
          <polygon
            points={`${mapX(w0)},${mapY(c0) - 72} ${mapX(w0) - 22},${mapY(c0) - 35} ${mapX(w0) + 22},${mapY(c0) - 35}`}
            className="fill-white stroke-rose-600 dark:fill-ink-900 dark:stroke-rose-400"
            strokeWidth="2.2"
          />
          <text x={mapX(w0)} y={mapY(c0) - 42} textAnchor="middle" className="fill-ink-900 font-mono text-[11px] font-bold dark:fill-white">
            12
          </text>
          <text x={mapX(w0) + 28} y={mapY(c0) + 4} className="fill-rose-700 font-mono text-[11px] font-bold dark:fill-rose-300">
            Start: w=5, c=18
          </text>

          {/* Next point w = 4.4 */}
          <circle cx={mapX(w1)} cy={mapY(c1)} r="5.5" className="fill-amber-500 stroke-white dark:stroke-ink-900" strokeWidth="2" />
          <text x={mapX(w1) - 10} y={mapY(c1) - 12} textAnchor="end" className="fill-amber-700 font-mono text-[11px] font-bold dark:fill-amber-300">
            Update 1: w=4,4 (C&apos;=9,6)
          </text>

          {/* Update step arrow on x-axis */}
          <line
            x1={mapX(w0)}
            y1={mapY(0) + 27}
            x2={mapX(w1) + 2}
            y2={mapY(0) + 27}
            className="text-rose-600 dark:text-rose-400"
            stroke="currentColor"
            strokeWidth="2.2"
            markerEnd="url(#ki-parabola-arrow)"
          />
          <text x={(mapX(w0) + mapX(w1)) / 2} y={mapY(0) + 42} textAnchor="middle" className="fill-rose-700 font-mono text-[10px] font-bold dark:fill-rose-300">
            −0,6
          </text>
        </svg>
      </div>
    </div>
  )
}
