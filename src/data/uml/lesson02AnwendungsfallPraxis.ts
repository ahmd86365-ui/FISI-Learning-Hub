import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'anwendungsfalldiagramm-ihk-praxis'
const lessonId = 'topic-uml-02-anwendungsfall-ihk-praxis'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const insight = (title: string, text: string): ContentBlock => ({ type: 'insight', title, text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Offizielle IHK-Musterlösungen (`Loe1.07` Buchungssystem & `Loe1.08` Platzreservierung) sicher lesen und auf eigene Aufgaben übertragen.',
    'Akteur-Vererbung (Generalisierung zwischen Akteuren, z. B. `Firmenkunde ──▷ Kunde`, `Administrator ──▷ Mitarbeiter`) korrekt modellieren.',
    'Prüfungsaufgaben aus der AP1 (`A1.04` Störungsmanagement Herbst 2023, `A1.05` Türschloss Herbst 2024) strukturiert lösen.'
  ),

  h('1. Vergleich der Beziehungen in IHK-Aufgaben'),
  illustration(
    'uml-use-case-relations',
    'Direktvergleich von «include», «extend» und Akteur-Generalisierung anhand von Loe1.07 und Loe1.08.'
  ),

  h('2. Offizielle IHK-Musterlösungen im Archiv (Loe1.07 & Loe1.08)'),
  table(['Prüfung / Datei', 'Akteure', 'Zentrale Modellierungs-Highlights'], [
    ['Loe1.07 (AE AP2 T1 Winter 2021 · Buchungssystem)', 'Patient, Angestellter', 'Sowohl `Termin anfragen` als auch `Terminanfrage abschließen` nutzen `«include»` → `Login`. `Terminanfrage abschließen` inkludiert außerdem `Anfrageliste anzeigen`. Optionale Erweiterungen (`«extend»` mit Notiz *„Wenn Spezialtermin“*): `Terminart auswählen` und `Ressourcen planen`.'],
    ['Loe1.08 (AE AP2 T1 Winter 2025 · Platzreservierung)', 'Kunde, Firmenkunde (──▷ Kunde), Mitarbeiter', 'Akteur-Generalisierung: `Firmenkunde` erbt alle Rechte von `Kunde` und darf zusätzlich `Benutzer registrieren`. `Platz reservieren` inkludiert immer `E-Mail-Adresse angeben` (`«include»`) und wird optional erweitert (`«extend»`) durch `Registrierungsnummer angeben` (*Wenn Reservierung als Firmenkunde erfolgt*) und `Sonderwünsche angeben` (*Wenn Sonderwünsche vorhanden*).'],
  ]),

  h('3. IHK AP1-Aufgaben zum Üben (A1.04 & A1.05)'),
  p('Die beiden AP1-Aufgaben im Archiv testen genau diese Kernmuster:'),
  list(
    '**A1.04 (Störungsmanagement, AP1 Herbst 2023 · OptiSoft-XXL GmbH):** Kunden senden Störungsmeldungen; die IT-Abteilung erfasst Störungsmeldungen und erstellt freitags die Arbeitsplanung (beinhaltet immer eine Priorisierung → `«include»`); das Serviceteam bearbeitet Arbeitsaufträge (beinhaltet immer eine Rückmeldung → `«include»`).',
    '**A1.05 (Türschloss, AP1 Herbst 2024):** Der Mitarbeiter kann `Tür öffnen` und `Tür zuschließen` (dabei findet immer eine `Berechtigungsprüfung` statt → `«include»`). Der Administrator kann alles, was ein Mitarbeiter kann (Generalisierung `Administrator ──▷ Mitarbeiter`), und zusätzlich `Türschlösser programmieren` (ebenfalls `«include»` → `Berechtigungsprüfung`).'
  ),
  insight(
    'Ergänzende Lösungshilfe zu A1.04 & A1.05',
    'In **A1.04**: Akteur links = `Kunde` (verbunden mit `Störungsmeldung senden`), Akteur rechts oben = `IT-Abteilung` (verbunden mit `Störungsmeldung erfassen` und `Arbeitsplanung erstellen` ⇢ `«include»` ⇢ `Priorisierung`), Akteur rechts unten = `Serviceteam` (`Arbeitsauftrag bearbeiten` ⇢ `«include»` ⇢ `Rückmeldung`). In **A1.05**: Akteur `Administrator` zeigt mit hohlem Dreieck auf `Mitarbeiter`; alle drei Use Cases (`Tür öffnen`, `Tür zuschließen`, `Türschlösser programmieren`) zeigen per gestricheltem `«include»`-Pfeil auf den gemeinsamen Use Case `Berechtigungsprüfung`.'
  ),
  tip('IHK-Signalwörter erkennen: **„beinhaltet immer“ / „dabei findet immer … statt“** ⇒ `«include»` · **„falls …“ / „wenn … vorhanden“** ⇒ `«extend»` mit Bedingungsnotiz · **„kann alles, was … kann, und zusätzlich …“** ⇒ Generalisierung (hohles Dreieck)!'),
  note('Die Original-Lösungsdiagramme `Loe1.07` und `Loe1.08` stehen unten direkt als PDF zum Vergleich bereit.'),

  h('Downloads & Originalquellen'),
  list(
    '[IHK-Übung A1.04: Störungsmanagement AP1 Herbst 2023 (PDF)](/resources/uml/uebung/u01_Anwendungsfalldiagramm/A1.04_Anwendungsfalldiagramm_Stoerungsmanagement_AP1_23h.pdf)',
    '[IHK-Übung A1.05: Türschloss AP1 Herbst 2024 (PDF)](/resources/uml/uebung/u01_Anwendungsfalldiagramm/A1.05_Anwendungsfalldiagramm_Tuerschloss_AP1_24h.pdf)',
    '[Offizielle Lösung Loe1.07: Arzt-Termin AE AP2 T1 21w (PDF)](/resources/uml/uebung/u01_Anwendungsfalldiagramm/Loe1.07_Anwendungsfalldiagramm_Arzt_Termin_AE_AP2_T1_21w.pdf)',
    '[Offizielle Lösung Loe1.08: Platzreservierung AE AP2 T1 25w (PDF)](/resources/uml/uebung/u01_Anwendungsfalldiagramm/Loe1.08_Anwendungsfalldiagramm_Platzreservierung_AE_AP2_T1_25w.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-uml-02-signal',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'A1.05 (AP1 Herbst 2024): „Der Administrator kann alles, was ein Mitarbeiter kann. Zusätzlich kann er die Türschlösser programmieren.“ Welche UML-Beziehung modelliert das Verhältnis zwischen `Administrator` und `Mitarbeiter`?',
    options: [
      { id: 'a', text: 'Generalisierung: Pfeil mit hohlem Dreieck vom Administrator zum Mitarbeiter' },
      { id: 'b', text: '«include»-Pfeil vom Mitarbeiter zum Administrator' },
      { id: 'c', text: '«extend»-Pfeil vom Administrator zum Mitarbeiter' },
    ],
    correctAnswer: 'a',
    explanation: 'Der Administrator ist ein spezialisierter Mitarbeiter – das hohle Dreieck zeigt immer zum allgemeinen Akteur (`Mitarbeiter`).',
  },
  {
    id: 'ex-uml-02-a104',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'A1.04 (AP1 Herbst 2023): „Die Arbeitsaufträge werden vom Serviceteam bearbeitet. Dies beinhaltet immer eine Rückmeldung.“ Welche Beziehung besteht zwischen `Arbeitsauftrag bearbeiten` und `Rückmeldung`?',
    options: [
      { id: 'a', text: '«include» von `Arbeitsauftrag bearbeiten` zu `Rückmeldung`' },
      { id: 'b', text: '«extend» von `Arbeitsauftrag bearbeiten` zu `Rückmeldung`' },
      { id: 'c', text: 'Generalisierung von `Rückmeldung` zu `Serviceteam`' },
    ],
    correctAnswer: 'a',
    explanation: 'Das Signalwort „beinhaltet immer“ verlangt eine `«include»`-Beziehung vom Basis-Fall zum eingeschlossenen Fall.',
  },
  {
    id: 'ex-uml-02-loe108',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'In `Loe1.08` (Platzreservierung) wird `Sonderwünsche angeben` nur ausgeführt, „Wenn Sonderwünsche vorhanden“. Wie ist die Beziehung zu `Platz reservieren` modelliert?',
    options: [
      { id: 'a', text: '«extend»-Pfeil von `Sonderwünsche angeben` zu `Platz reservieren` plus Notiz mit Bedingung' },
      { id: 'b', text: '«include»-Pfeil von `Platz reservieren` zu `Sonderwünsche angeben`' },
      { id: 'c', text: 'Direkte Assoziation ohne Stereotyp' },
    ],
    correctAnswer: 'a',
    explanation: 'Optionale Erweiterungen werden per `«extend»` (Pfeil zeigt auf den Basis-Fall) und angehängter Bedingungsnotiz dargestellt.',
  },
  {
    id: 'ex-uml-02-a105-open',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A1.05: Warum wird `Berechtigungsprüfung` in der Türschloss-Aufgabe nicht direkt mit den Akteuren verbunden, sondern über `«include»` eingebunden?',
    explanation: 'Ergänzende Lösung: Die Berechtigungsprüfung ist kein eigenständig vom Benutzer gestarteter Geschäftsfall, sondern ein zwingender Teilschritt, der bei jedem Öffnen, Zuschließen und Programmieren automatisch durchlaufen wird.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-uml-02-signals',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche IHK-Signalwörter sprechen für `«include»`, `«extend»` und Generalisierung?',
    correctAnswer: '„immer / beinhaltet“ → «include» · „optional / falls / wenn“ → «extend» · „kann alles, was … kann“ → Generalisierung.',
    explanation: 'Diese Signalwörter finden sich u. a. in A1.04, A1.05, Loe1.07 und Loe1.08.',
    tags: ['UML', 'IHK', 'Signalwörter'],
  },
  {
    id: 'fc-uml-02-actor-gen',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Was bedeutet ein Generalisierungspfeil (hohles Dreieck) von `Firmenkunde` zu `Kunde` in `Loe1.08`?',
    correctAnswer: 'Der Firmenkunde erbt alle Anwendungsfälle des Kunden und kann zusätzlich eigene Anwendungsfälle ausführen.',
    explanation: 'Das erspart doppelte Linien zu allen gemeinsamen Anwendungsfällen.',
    tags: ['UML', 'Akteur', 'Generalisierung'],
  },
  {
    id: 'fc-uml-02-note',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie wird die Bedingung für eine `«extend»`-Beziehung im IHK-Diagramm dokumentiert?',
    correctAnswer: 'In einer angehefteten Notiz (Rechteck mit geknickter Ecke), gestrichelt mit dem «extend»-Pfeil verbunden.',
    explanation: 'Beispiele aus Loe1.07/Loe1.08: „Wenn Spezialtermin“, „Wenn Sonderwünsche vorhanden“.',
    tags: ['UML', 'extend', 'Notiz'],
  },
]

export const uml02AnwendungsfallPraxisTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'uml',
  title: '2. Anwendungsfalldiagramme in IHK-Prüfungen',
  shortIntro: 'Akteur-Generalisierung, Signalwörter und Praxisbeispiele aus AP1/AP2 (A1.04, A1.05, Loe1.07, Loe1.08).',
  order: 2,
  content,
  exercises,
  flashcards,
}
