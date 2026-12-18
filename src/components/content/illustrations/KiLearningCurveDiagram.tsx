export function KiLearningCurveDiagram() {
  // Exact recurrence from slides: w_{t+1} = w_t - 0.05 * C'(w_t)
  // C'(w) = (2w - 3 - 1) * 2 = 4(w - 2) -> w_{t+1} = w_t - 0.2*(w_t - 2) = 2 + 0.8^t * (5 - 2)
  const points = Array.from({ length: 31 }, (_, epoch) => ({
    epoch,
    w: 2 + Math.pow(0.8, epoch) * 3,
  }))

  const mapX = (e: number) => 76 + (e / 30) * 590
  const mapY = (w: number) => 240 - (w / 6) * 195

  return (
    <div className="w-full space-y-3 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Lernkurve: Entwicklung des Gewichts w über 30 Epochen
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: KI_lang_v4_Druckfassung_1.pdf (Folie 46)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 720 290"
          className="mx-auto w-full max-w-[720px]"
          role="img"
          aria-label="Lernkurve des Gewichts w von Startwert 5 in Epoche 0 bis zum optimalen Wert 2 nach 30 Epochen"
        >
          {/* Horizontal grid */}
          {[0, 1, 2, 3, 4, 5, 6].map((w) => (
            <g key={w}>
              <line
                x1={mapX(0)}
                y1={mapY(w)}
                x2={mapX(30)}
                y2={mapY(w)}
                className={w === 2 ? 'stroke-emerald-500/70' : 'stroke-ink-200 dark:stroke-ink-800'}
                strokeDasharray={w === 2 ? '5 4' : undefined}
                strokeWidth={w === 2 ? '1.6' : '1'}
              />
              <text
                x={mapX(0) - 10}
                y={mapY(w) + 4}
                textAnchor="end"
                className="fill-ink-600 font-mono text-[11px] dark:fill-ink-400"
              >
                {w}
              </text>
            </g>
          ))}

          {/* Vertical grid */}
          {[0, 5, 10, 15, 20, 25, 30].map((e) => (
            <g key={e}>
              <line x1={mapX(e)} y1={mapY(0)} x2={mapX(e)} y2={mapY(6)} className="stroke-ink-200 dark:stroke-ink-800" strokeWidth="1" />
              <text x={mapX(e)} y={mapY(0) + 18} textAnchor="middle" className="fill-ink-600 font-mono text-[11px] dark:fill-ink-400">
                {e}
              </text>
            </g>
          ))}

          {/* Axes */}
          <line x1={mapX(0)} y1={mapY(0)} x2={mapX(30)} y2={mapY(0)} className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.8" />
          <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(6)} className="stroke-ink-700 dark:stroke-ink-300" strokeWidth="1.8" />

          {/* Axis titles */}
          <text x="370" y="280" textAnchor="middle" className="fill-ink-800 text-xs font-bold dark:fill-ink-200">
            Epoche (Durchläufe der Trainingsschleife)
          </text>
          <text
            x="24"
            y="142"
            textAnchor="middle"
            transform="rotate(-90 24 142)"
            className="fill-ink-800 text-xs font-bold dark:fill-ink-200"
          >
            Gewicht w
          </text>

          {/* Connecting line */}
          <polyline
            points={points.map((pt) => `${mapX(pt.epoch).toFixed(1)},${mapY(pt.w).toFixed(1)}`).join(' ')}
            fill="none"
            className="stroke-rose-500/60 dark:stroke-rose-400/60"
            strokeWidth="1.8"
          />

          {/* Diamond markers per epoch */}
          {points.map((pt) => {
            const cx = mapX(pt.epoch)
            const cy = mapY(pt.w)
            return (
              <polygon
                key={pt.epoch}
                points={`${cx},${cy - 4.5} ${cx + 4.5},${cy} ${cx},${cy + 4.5} ${cx - 4.5},${cy}`}
                className="fill-rose-600 dark:fill-rose-400"
              />
            )
          })}

          {/* Annotation box */}
          <rect
            x="388"
            y="68"
            width="264"
            height="66"
            rx="8"
            className="fill-emerald-50/90 stroke-emerald-300 dark:fill-emerald-500/10 dark:stroke-emerald-500/40"
            strokeWidth="1.4"
          />
          <text x="520" y="90" textAnchor="middle" className="fill-emerald-900 text-xs font-bold dark:fill-emerald-200">
            Nach 30 Epochen ist w = 2 erreicht
          </text>
          <text x="520" y="108" textAnchor="middle" className="fill-ink-700 font-mono text-[10.5px] dark:fill-ink-300">
            Epoche 0: 5,00 → 1: 4,40 → 2: 3,92 → 3: 3,54
          </text>
          <text x="520" y="124" textAnchor="middle" className="fill-ink-600 text-[10.5px] dark:fill-ink-400">
            Große Schritte am Anfang, immer feiner am Ziel
          </text>
        </svg>
      </div>
    </div>
  )
}
