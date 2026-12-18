export function UmlClassRelationshipsDiagram() {
  const items = [
    {
      title: '1. Assoziation',
      desc: 'Allgemeine Beziehung mit Multiplizität',
      left: 'Kunde', right: 'Konto', mLeft: '1', mRight: '*',
      type: 'assoc',
    },
    {
      title: '2. Gerichtete Assoziation',
      desc: 'Wähler kennt Partei, aber nicht umgekehrt',
      left: 'Wähler', right: 'Partei', mLeft: '*', mRight: '1',
      type: 'directed',
    },
    {
      title: '3. Bidirektionale Assoziation',
      desc: 'Beide Klassen kennen einander',
      left: 'Kunde', right: 'Konto', mLeft: '1', mRight: '*',
      type: 'bidir',
    },
    {
      title: '4. Aggregation („hat-ein“)',
      desc: 'Hohle Raute am Ganzen (Teile eigenständig)',
      left: 'Motor', right: 'Auto', mLeft: '0..1', mRight: '0..1',
      type: 'aggr',
    },
    {
      title: '5. Komposition (existenziell)',
      desc: 'Gefüllte Raute am Ganzen (Teil hängt ab)',
      left: 'Wohnung', right: 'Haus', mLeft: '*', mRight: '1',
      type: 'comp',
    },
    {
      title: '6. Vererbung („ist-ein“)',
      desc: 'Hohles Dreieck zeigt zur Oberklasse',
      left: 'LKW', right: 'Auto', mLeft: '', mRight: '',
      type: 'inherit',
    },
    {
      title: '7. Realisierung (Interface)',
      desc: 'Gestrichelt + hohles Dreieck zum Interface',
      left: 'Haus', right: 'Bauplan', mLeft: '', mRight: '',
      type: 'realize',
    },
    {
      title: '8. Abhängigkeit („benutzt“)',
      desc: 'Gestrichelt + offener Pfeil',
      left: 'Handwerker', right: 'Werkzeug', mLeft: '*', mRight: '*',
      type: 'depend',
    },
  ] as const

  return (
    <div className="w-full space-y-4 rounded-xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-3 dark:border-ink-800">
        <span className="font-mono text-sm font-bold text-ink-900 dark:text-white">
          Alle 8 UML-Klassenbeziehungen im Überblick
        </span>
        <span className="rounded bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          Quelle: T04_UML_Assoziation.pdf
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.title} className="rounded-lg border border-ink-200 bg-ink-50/40 p-3 dark:border-ink-800 dark:bg-ink-950/40">
            <div className="text-xs font-bold text-ink-900 dark:text-white">{item.title}</div>
            <div className="mt-0.5 text-[0.72rem] text-ink-500 dark:text-ink-400">{item.desc}</div>
            <svg viewBox="0 0 320 46" className="mt-2 w-full" role="img" aria-label={`${item.title}: ${item.left} und ${item.right}`}>
              <rect x="4" y="10" width="90" height="26" rx="3" className="fill-white stroke-ink-700 dark:fill-ink-900 dark:stroke-ink-300" strokeWidth="1.5" />
              <text x="49" y="27" textAnchor="middle" className="fill-ink-900 text-[11px] font-bold dark:fill-white">{item.left}</text>

              <rect x="226" y="10" width="90" height="26" rx="3" className="fill-white stroke-ink-700 dark:fill-ink-900 dark:stroke-ink-300" strokeWidth="1.5" />
              <text x="271" y="27" textAnchor="middle" className="fill-ink-900 text-[11px] font-bold dark:fill-white">{item.right}</text>

              {item.mLeft && <text x="108" y="15" textAnchor="middle" className="fill-brand-700 text-[10px] font-bold dark:fill-brand-300">{item.mLeft}</text>}
              {item.mRight && (
                <text
                  x={item.type === 'aggr' || item.type === 'comp' ? 192 : 208}
                  y="15"
                  textAnchor="middle"
                  className="fill-brand-700 text-[10px] font-bold dark:fill-brand-300"
                >
                  {item.mRight}
                </text>
              )}

              {/* Connector line */}
              {item.type === 'assoc' && (
                <line x1="94" y1="23" x2="226" y2="23" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
              )}
              {item.type === 'directed' && (
                <>
                  <line x1="94" y1="23" x2="222" y2="23" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <path d="M214,17 L224,23 L214,29" fill="none" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
              {item.type === 'bidir' && (
                <>
                  <line x1="98" y1="23" x2="222" y2="23" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <path d="M106,17 L96,23 L106,29" fill="none" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <path d="M214,17 L224,23 L214,29" fill="none" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
              {item.type === 'aggr' && (
                <>
                  <line x1="94" y1="23" x2="202" y2="23" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <polygon points="202,23 214,16 226,23 214,30" className="fill-white stroke-ink-800 dark:fill-ink-900 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
              {item.type === 'comp' && (
                <>
                  <line x1="94" y1="23" x2="202" y2="23" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <polygon points="202,23 214,16 226,23 214,30" className="fill-ink-800 stroke-ink-800 dark:fill-ink-200 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
              {item.type === 'inherit' && (
                <>
                  <line x1="94" y1="23" x2="210" y2="23" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <polygon points="210,15 225,23 210,31" className="fill-white stroke-ink-800 dark:fill-ink-900 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
              {item.type === 'realize' && (
                <>
                  <line x1="94" y1="23" x2="210" y2="23" strokeDasharray="5 4" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <polygon points="210,15 225,23 210,31" className="fill-white stroke-ink-800 dark:fill-ink-900 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
              {item.type === 'depend' && (
                <>
                  <line x1="94" y1="23" x2="222" y2="23" strokeDasharray="5 4" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                  <path d="M214,17 L224,23 L214,29" fill="none" className="stroke-ink-800 dark:stroke-ink-200" strokeWidth="1.6" />
                </>
              )}
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}
