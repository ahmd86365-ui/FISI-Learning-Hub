import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'aktivitaetsdiagramm-ablaufmodellierung'
const lessonId = 'topic-uml-03-aktivitaetsdiagramm'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Alle zentralen Notationselemente eines **UML-Aktivitätsdiagramms** aus `T02` (`Kfz reservieren`) sicher unterscheiden.',
    'Entscheidung (`[Bedingung]`) und Zusammenführung (**Oder** – Raute) sauber von Teilung (Splitting) und Synchronisation (**Und** – schwarzer Balken) abgrenzen.',
    'Aktivitätsendknoten (gesamter Prozess endet) von Ablaufende (einzelner Zweig endet) unterscheiden.',
    'Geschäfts- und IT-Prozesse mit Akteur-Spalten (Swimlanes) und Prüfungslogik modellieren (`A2.01`, `A2.05`, `A2.06`).'
  ),

  h('1. Notation & Ablauf am Beispiel KFZ reservieren (T02) und Rechnungsprüfung (A2.05)'),
  p('Während ein Anwendungsfalldiagramm zeigt, **was** ein System leistet, beschreibt das **Aktivitätsdiagramm** den genauen **zeitlich-logischen Ablauf** eines Prozesses – inklusive Verzweigungen, Schleifen, paralleler Schritte und ausgetauschter Objekte.'),
  illustration(
    'uml-activity-notation',
    'UML-Aktivitätsdiagramm-Symbole (nach T02) und ergänzende Musterlösung zu A2.05 (Rechnungsprüfung AP1 Herbst 2025).'
  ),

  h('2. Alle Symbole aus T02 im Detail'),
  table(['Symbol', 'Darstellung laut T02', 'Bedeutung'], [
    ['Startknoten', 'Ausgefüllter schwarzer Kreis', 'Einstiegspunkt der Aktivität'],
    ['Aktion (Aktionsknoten)', 'Rechteck mit abgerundeten Ecken', 'Einzelner Arbeitsschritt (z. B. `Kunde identifizieren`, `prüfe NAS-1`)'],
    ['Kontrollfluss', 'Durchgezogener Pfeil', 'Zeigt die Reihenfolge von einer Aktion zur nächsten'],
    ['Objektknoten & Objektfluss', 'Eckiges Rechteck + Pfeile', 'Datenobjekt, das zwischen Aktionen übergeben wird (z. B. `Reservierung` in T02)'],
    ['Entscheidung (Raute)', 'Raute mit 1 Eingang, 2+ Ausgängen', 'Verzweigung anhand von Bedingungen in eckigen Klammern `[ok]`, `[Abbruch]`'],
    ['Zusammenführung (Oder)', 'Raute mit 2+ Eingängen, 1 Ausgang', 'Führt alternative Zweige wieder zusammen (es reicht, wenn **ein** Zweig ankommt)'],
    ['Teilung (Splitting / Fork)', 'Schwarzer Balken: 1 Eingang, 2+ Ausgänge', 'Startet **gleichzeitige (parallele)** Teilabläufe'],
    ['Synchronisation (Und / Join)', 'Schwarzer Balken: 2+ Eingänge, 1 Ausgang', 'Wartet, bis **alle** parallelen Zweige abgeschlossen sind, bevor es weitergeht'],
    ['Endknoten (Aktivitätsende)', 'Schwarzer Punkt mit äußerem Ring', 'Beendet die gesamte Aktivität'],
    ['Ablaufende (Flow Final)', 'Kreis mit Kreuz (⊗)', 'Beendet nur den jeweiligen Einzelzweig, nicht zwingend die Gesamtaktivität'],
  ]),
  tip('Häufigste Prüfungsfalle: **Raute = ODER (alternativ)** vs. **Balken = UND (parallel)**! Bei `A2.05` (Rechnungsprüfung) steht im Text „wird **gleichzeitig** die Rechnung bezahlt und archiviert“ → hier ist zwingend ein **Teilungs- und Synchronisationsbalken** gefragt!'),

  h('3. Übungs- und IHK-Prüfungsaufgaben im Archiv (u02_Aktivitätsdiagramm)'),
  table(['Aufgabe', 'Prozess & Schwerpunkt'], [
    ['A2.01 (Kreditantrag)', 'Geschäftsprozess „Kreditvergabe“ mit 3 Spalten (Swimlanes: Kundenberater, Schufa, Buchhaltung). Entscheidung bei `<= 1000 EUR` vs. `> 1000 EUR` (Schufa-Prüfung). Vorgehen laut Dozent: 1. Akteure markieren, 2. Aktionen markieren, 3. Bedingungen markieren, 4. in Spalten eintragen & verbinden.'],
    ['A2.02 (Vertrieb AE G1 11s)', 'Vertriebsprozess (mit Dozenten-Hinweis zu einem leichten Fehler in Schritt 9 der Vorlage).'],
    ['A2.04 (Kurierfahrt AE G1 09s)', 'Ablauf einer Kurierfahrt aus der Abschlussprüfung Sommer 2009.'],
    ['A2.05 (Rechnungsprüfung AP1 25h)', 'Automatische Prüfung → bei `>= 1.000 EUR` manuelle Prüfung → bei Erfolg **gleichzeitig** bezahlen & archivieren (Teilung + Synchronisation).'],
    ['A2.06 (Speicherüberwachung SI AP2 T1 22s)', 'Speichermonitor für `NAS-1` (10 TiB) und `NAS-2` (1 PiB): gestaffelte Schwellwerte (`> 40 % und < 60 %`, `> 60 % und < 80 %`, `> 80 %`) steuern das Verschieben alter Dateien.'],
  ]),
  note('Achte in `A2.06` (`Speicherüberwachung`) auf saubere, lückenlose und überschneidungsfreie Guard-Bedingungen in eckigen Klammern `[ ... ]` an den Ausgängen der Entscheidungsraute (einschließlich des Falls `<= 40 %`, in dem nichts verschoben wird!).'),

  h('Downloads & Originalquellen'),
  list(
    '[Fachskript T02: Aktivitätsdiagramm KFZ reservieren (PDF)](/resources/uml/text/T02_Aktivitaetsdiagramm_KFZ_reservieren.pdf)',
    '[Übung A2.01: Kreditantrag mit Akteuren (PDF)](/resources/uml/uebung/u02_Aktivitaetsdiagramm/A2.01_Aktivitaetsdiagramm_Kreditantrag.pdf)',
    '[IHK-Übung A2.02: Vertrieb AE G1 11s (PDF)](/resources/uml/uebung/u02_Aktivitaetsdiagramm/A2.02_Aktivitaetsdiagramm_Vertrieb_AE_G1_11s.pdf)',
    '[IHK-Übung A2.04: Kurierfahrt AE G1 09s (PDF)](/resources/uml/uebung/u02_Aktivitaetsdiagramm/A2.04_Aktivitaetsdiagramm_Kurierfahrt_AE_G1_09s.pdf)',
    '[IHK-Übung A2.05: Rechnungsprüfung AP1 Herbst 2025 (PDF)](/resources/uml/uebung/u02_Aktivitaetsdiagramm/A2.05_Aktivitaetsdiagramm_Rechnungspruefung_AP1_25h.pdf)',
    '[IHK-Übung A2.06: Speicherüberwachung SI AP2 T1 22s (PDF)](/resources/uml/uebung/u02_Aktivitaetsdiagramm/A2.06_Aktivitaetsdiagramm_Speicherueberwachung_SI_AP2_T1_22s.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-uml-03-parallel',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'A2.05 (Rechnungsprüfung): „Wird gleichzeitig die Rechnung bezahlt und archiviert.“ Welches UML-Symbol leitet diese parallele Ausführung ein?',
    options: [
      { id: 'a', text: 'Teilungsbalken (Splitting / Fork – dicker schwarzer Balken)' },
      { id: 'b', text: 'Entscheidungsraute' },
      { id: 'c', text: 'Objektknoten' },
    ],
    correctAnswer: 'a',
    explanation: 'Parallele Abläufe werden mit einem Teilungsbalken (Fork) gestartet und mit einem Synchronisationsbalken (Join) wieder zusammengeführt.',
  },
  {
    id: 'ex-uml-03-merge',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Worin besteht der Unterschied zwischen einer Zusammenführungsraute (Oder) und einem Synchronisationsbalken (Und)?',
    options: [
      { id: 'a', text: 'Die Raute lässt den Ablauf weiterlaufen, sobald ein alternativer Zweig ankommt; der Balken wartet auf alle eingehenden parallelen Zweige.' },
      { id: 'b', text: 'Beide Symbole bedeuten exakt dasselbe.' },
      { id: 'c', text: 'Die Raute darf nur am Prozessende stehen.' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T02: Zusammenführung = Oder (alternative Pfade), Synchronisation = Und (parallele Pfade müssen alle fertig sein).',
  },
  {
    id: 'ex-uml-03-guards',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wie werden Bedingungen (Guards) an den Ausgängen einer Entscheidungsraute im UML-Aktivitätsdiagramm notiert?',
    options: [
      { id: 'a', text: 'In eckigen Klammern, z. B. `[ok]` oder `[>= 1.000 EUR]`' },
      { id: 'b', text: 'In doppelten spitzen Klammern, z. B. `«ok»`' },
      { id: 'c', text: 'In geschweiften Klammern mit Semikolon' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T02: Bedingungen an Kontrollflüssen stehen in eckigen Klammern (`[Kunde identifiziert]`, `[Abbruch]`).',
  },
  {
    id: 'ex-uml-03-kredit',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A2.01 (Kreditantrag): Welche drei Spalten (Akteure/Bereiche) werden im Aktivitätsdiagramm angelegt, und warum bekommt der Kunde keine eigene Spalte?',
    explanation: 'Ergänzende Lösung: Die drei Spalten lauten **Kundenberater**, **Schufa** und **Buchhaltung**. Der Kunde erhält keine Spalte, weil die Aufgabenstellung ausdrücklich festlegt: „Die Aktivitäten des Kunden sollen nicht dargestellt werden.“',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-uml-03-action-vs-obj',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie unterscheiden sich Aktion und Objektknoten optisch im Aktivitätsdiagramm (T02)?',
    correctAnswer: 'Aktion = abgerundetes Rechteck; Objektknoten = eckiges Rechteck.',
    explanation: 'Beispiel aus T02: Aktion `Kfz reservieren` (abgerundet) übergibt Objektknoten `Reservierung` (eckig) an `Reservierung bestätigen`.',
    tags: ['UML', 'Aktivitätsdiagramm'],
  },
  {
    id: 'fc-uml-03-end',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie unterscheiden sich Endknoten (Punkt im Ring) und Ablaufende (Kreis mit Kreuz ⊗)?',
    correctAnswer: 'Der Endknoten beendet die gesamte Aktivität; das Ablaufende beendet nur den jeweiligen einzelnen Kontrollflusszweig.',
    explanation: 'Beide Symbole sind in T02 Seite 1 direkt gegenübergestellt.',
    tags: ['UML', 'Aktivitätsdiagramm', 'Endknoten'],
  },
  {
    id: 'fc-uml-03-steps',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche drei Textelemente soll man laut A2.01 vor dem Zeichnen eines Aktivitätsdiagramms im Aufgabentext markieren?',
    correctAnswer: '1. Akteure (Stellen), 2. Aktionen (Tätigkeiten), 3. Bedingungen (Entscheidungen).',
    explanation: 'Das systematische Markieren im Text verhindert vergessene Zweige in der IHK-Prüfung.',
    tags: ['UML', 'Vorgehen', 'IHK'],
  },
]

export const uml03AktivitaetsdiagrammTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'uml',
  title: '3. Aktivitätsdiagramm – Kontrollfluss, Entscheidungen & Parallelität',
  shortIntro: 'Start-/Endknoten, Aktionen, Objektfluss, Entscheidungen (Oder), Teilung & Synchronisation (Und) und IHK-Prozesse (T02, A2.01–A2.06).',
  order: 3,
  content,
  exercises,
  flashcards,
}
