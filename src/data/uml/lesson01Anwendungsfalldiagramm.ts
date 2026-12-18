import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'anwendungsfalldiagramm-grundlagen'
const lessonId = 'topic-uml-01-anwendungsfalldiagramm-grundlagen'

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
    'Zweck und Aufbau eines **UML-Anwendungsfalldiagramms** (Use Case Diagram) aus Kundensicht verstehen (`T01`).',
    'Die Grundsymbole **Akteur** (`actor`), **Systemgrenze**, **Fremdsystem (Quader)** und **Anwendungsfall** (`use-case`) korrekt verwenden.',
    'Die drei Beziehungen **Generalisierung**, **`«include»`** und **`«extend»`** (inkl. Extension Point & Bedingung) mit exakter Pfeilrichtung anwenden.',
    'Aus einer Alltagsbeschreibung sinnvolle Anwendungsfälle ableiten (`A1.01` & `A1.02`: Wecker).'
  ),

  h('1. Das Anwendungsfalldiagramm am Beispiel Waschmaschine (T01)'),
  p('Ein **Anwendungsfall** (`use-case`) beschreibt eine **Dienstleistung**, die das System für seine Benutzer erbringen kann bzw. soll. Ein **Akteur** (`actor`) ist eine Person (Strichmännchen), die das System von außen benutzt. Ist ein anderes technisches System der Nutzer, wird es laut `T01` als **Quader** dargestellt.'),
  illustration(
    'uml-use-case-waschmaschine',
    'UML-Anwendungsfalldiagramm „Waschmaschine“ nach T01_Anwendungsfalldiagramm_Waschmaschine.pdf.'
  ),

  h('2. Symbole und Beziehungen laut T01'),
  table(['Element / Beziehung', 'Darstellung', 'Bedeutung & Pfeilrichtung'], [
    ['Systemgrenze', 'Rechteck mit Systemname oben', 'Trennt das betrachtete System von seiner Außenwelt (Akteure stehen außen!)'],
    ['Akteur (actor)', 'Strichmännchen (Person) / Quader (System)', 'Nutzer oder fremdes System, das mit dem System interagiert'],
    ['Anwendungsfall (use-case)', 'Ellipse mit Tätigkeitsname', 'Konkrete Dienstleistung, die das System erbringt (Verb + Substantiv)'],
    ['Generalisierung', 'Durchgezogene Linie + hohles Dreieck', 'Am hohlen Dreieck steht der **allgemeine Fall** (`Wäsche waschen`), am Pfeilende der **Spezialfall** (`Kochwäsche`, `Buntwäsche`)'],
    ['«include» (Stereotyp)', 'Gestrichelter Pfeil + offene Spitze', 'Basis-Fall am Pfeilende enthält **immer** den Fall an der Pfeilspitze („Fall A schließt Fall B ein“).'],
    ['«extend» (Stereotyp)', 'Gestrichelter Pfeil + offene Spitze', 'Erweiterung am Pfeilende kann den Basis-Fall an der Pfeilspitze **optional** unter einer Bedingung erweitern („Fall X erweitert Fall Y“).'],
  ]),
  tip('Prüfungs-Eselsbrücke aus `T01`: Die Beschriftung in doppelten spitzen Klammern (`«include»`, `«extend»`) heißt **Stereotyp**. Prüfe die Pfeilrichtung immer mit dem Satz: *„Wäsche waschen schließt Schleudern und trocknen ein“* (→) bzw. *„Vorwaschgang erweitert Wäsche waschen“* (→).'),

  h('3. Übungsaufgaben A1.01 & A1.02: Vom Wecker zum Anwendungsfalldiagramm'),
  p('In `A1.01` werden zunächst alle sinnvollen, gewöhnlichen Tätigkeiten gesammelt, mit denen man einen Wecker nutzt oder pflegt. In `A1.02` werden daraus die Anwendungsfälle im System `Wecker` modelliert:'),
  list(
    'Licht anschalten',
    'Uhrzeit stellen · Weckzeit stellen',
    'Weckton aktivieren · Weckton deaktivieren',
    'Uhrzeit ablesen · Weckzeit ablesen'
  ),
  insight(
    'Ergänzende Modellierungshilfe zu A1.02 (Wecker)',
    'Akteur außerhalb des Rechtecks `Wecker`: **Benutzer** (Strichmännchen). Alle sieben genannten Anwendungsfälle liegen als Ellipsen innerhalb der Systemgrenze `Wecker` und sind per Assoziationslinie mit dem Akteur `Benutzer` verbunden. Optional lassen sich `Uhrzeit stellen` / `Weckzeit stellen` und `Weckton aktivieren` / `deaktivieren` übersichtlich gruppieren.'
  ),
  note('Achte darauf: Anwendungsfälle beschreiben immer das **Was** (Sicht von außen), nicht interne technische Details oder zeitliche Abläufe – für Abläufe nutzt UML das Aktivitätsdiagramm (Lektion 3).'),

  h('Downloads & Originalquellen'),
  list(
    '[Fachskript T01: Anwendungsfalldiagramm Waschmaschine (PDF)](/resources/uml/text/T01_Anwendungsfalldiagramm_Waschmaschine.pdf)',
    '[Übung A1.01: Anwendungsfall Tätigkeiten Wecker (PDF)](/resources/uml/uebung/u01_Anwendungsfalldiagramm/A1.01_Anwendungsfall_Taetigkeiten_Wecker.pdf)',
    '[Übung A1.02: Anwendungsfalldiagramm Wecker (PDF)](/resources/uml/uebung/u01_Anwendungsfalldiagramm/A1.02_Anwendungsfalldiagramm_Wecker.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-uml-01-include',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Wohin zeigt die Pfeilspitze bei einer `«include»`-Beziehung im Anwendungsfalldiagramm?',
    options: [
      { id: 'a', text: 'Vom Basis-Fall zum zwingend eingeschlossenen Anwendungsfall („Fall A schließt Fall B ein“)' },
      { id: 'b', text: 'Vom eingeschlossenen Fall zurück zum Basis-Fall' },
      { id: 'c', text: 'Immer zum Akteur außerhalb der Systemgrenze' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T01: Der Basis-Fall am Pfeilende enthält immer den Fall an der Pfeilspitze (`Wäsche waschen` ⇢ `Schleudern und trocknen`).',
  },
  {
    id: 'ex-uml-01-extend',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Wohin zeigt die Pfeilspitze bei einer `«extend»`-Beziehung (z. B. `Vorwaschgang` und `Wäsche waschen`)?',
    options: [
      { id: 'a', text: 'Von der optionalen Erweiterung (`Vorwaschgang`) zum Basis-Fall (`Wäsche waschen`)' },
      { id: 'b', text: 'Vom Basis-Fall zur optionalen Erweiterung' },
      { id: 'c', text: 'Mit einem hohlen Dreieck auf den Akteur' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T01: „Fall X erweitert Fall Y“ – der Pfeil zeigt vom erweiternden Fall (`Vorwaschgang`) auf den Basis-Fall (`Wäsche waschen`).',
  },
  {
    id: 'ex-uml-01-actor',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wo werden Akteure in einem UML-Anwendungsfalldiagramm platziert?',
    options: [
      { id: 'a', text: 'Außerhalb der Systemgrenze' },
      { id: 'b', text: 'Innerhalb der Ellipse eines Anwendungsfalls' },
      { id: 'c', text: 'In der Mitte des System-Rechtecks' },
    ],
    correctAnswer: 'a',
    explanation: 'Akteure sind externe Benutzer oder Fremdsysteme und stehen stets außerhalb der Systemgrenze.',
  },
  {
    id: 'ex-uml-01-wecker',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A1.02: Nenne die Bestandteile (Systemgrenze, Akteur, Anwendungsfälle) für das UML-Anwendungsfalldiagramm eines Weckers.',
    explanation: 'Ergänzende Lösung: Systemgrenze `Wecker`, Akteur `Benutzer` außerhalb, innen die 7 Ellipsen (Licht anschalten, Uhrzeit stellen, Weckzeit stellen, Weckton aktivieren, Weckton deaktivieren, Uhrzeit ablesen, Weckzeit ablesen) jeweils mit Linie zum Benutzer.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-uml-01-usecase',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was beschreibt ein Anwendungsfall (Use Case) laut T01?',
    correctAnswer: 'Eine Dienstleistung, die das System für seine Nutzer erbringen kann bzw. soll.',
    explanation: 'Er wird als Ellipse innerhalb der Systemgrenze dargestellt.',
    tags: ['UML', 'Anwendungsfalldiagramm'],
  },
  {
    id: 'fc-uml-01-stereotype',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie bezeichnet man Beschriftungen in doppelten spitzen Klammern wie `«include»` oder `«extend»`?',
    correctAnswer: 'Stereotyp',
    explanation: 'Aus T01: Stereotype präzisieren die Bedeutung einer UML-Beziehung.',
    tags: ['UML', 'Stereotyp'],
  },
  {
    id: 'fc-uml-01-gen',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welcher Fall steht bei der Generalisierung im Use-Case-Diagramm am hohlen Dreieck?',
    correctAnswer: 'Der allgemeine Fall (am Pfeilende steht der Spezialfall).',
    explanation: 'Beispiel T01: `Kochwäsche waschen` und `Buntwäsche waschen` zeigen mit hohlem Dreieck auf `Wäsche waschen`.',
    tags: ['UML', 'Generalisierung'],
  },
  {
    id: 'fc-uml-01-sysactor',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie wird laut T01 ein Akteur dargestellt, wenn es sich um ein anderes technisches System handelt?',
    correctAnswer: 'Als Quader (statt als Strichmännchen).',
    explanation: 'Strichmännchen stehen für menschliche Rollen, Quader (oder Rechtecke mit `«system»`) für Fremdsysteme.',
    tags: ['UML', 'Akteur'],
  },
]

export const uml01AnwendungsfallGrundlagenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'uml',
  title: '1. Anwendungsfalldiagramm – Grundlagen, Symbole & Beziehungen',
  shortIntro: 'Akteure, Systemgrenze, Use Cases, Generalisierung, «include» und «extend» am Beispiel Waschmaschine & Wecker (T01, A1.01–A1.02).',
  order: 1,
  content,
  exercises,
  flashcards,
}
