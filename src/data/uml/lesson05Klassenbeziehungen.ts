import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'klassendiagramm-beziehungen-vererbung'
const lessonId = 'topic-uml-05-klassenbeziehungen-vererbung'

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
    'Alle acht Beziehungen zwischen Klassen aus `T04_UML_Assoziation.pdf` sicher erkennen, zeichnen und anhand von Multiplizitäten lesen.',
    '**Aggregation** (hohle Raute, eigenständige Teile) sauber von **Komposition** (gefüllte Raute, existenzielle Abhängigkeit) unterscheiden.',
    '**Vererbung** („ist-ein“-Beziehung, Generalisierung/Spezialisierung) von **Realisierung** (Interface) und **Abhängigkeit** („benutzt“) abgrenzen.',
    'Die Zuordnungsaufgabe `A3.08` sowie die IHK-Vererbungsaufgabe `A3.09` (`Versicherungsobjekt` – AP1 Frühjahr 2023) fehlerfrei lösen.'
  ),

  h('1. Die 8 Beziehungen zwischen Klassen nach T04'),
  p('Klassen stehen in echten Software-Systemen selten isoliert. Das Fachskript `T04_UML_Assoziation.pdf` führt die acht zentralen Beziehungsarten progressiv ein – von der einfachen Assoziation bis zu Vererbung, Realisierung und Abhängigkeit:'),
  illustration(
    'uml-class-relationships',
    'Alle acht UML-Klassenbeziehungen mit exakter Pfeil-/Rautensymbolik und Multiplizitäten nach T04_UML_Assoziation.pdf.'
  ),

  h('2. Multiplizitäten sicher lesen'),
  table(['Multiplizität', 'Bedeutung', 'Beispiel aus T04'], [
    ['`1`', 'Genau eins', 'Ein Konto hat immer genau `1` Inhaber (`Kunde`).'],
    ['`0..1`', 'Null oder eins (optional)', 'Ein Auto hat `0..1` Motor; ein Motor steckt in `0..1` Auto.'],
    ['`*` (oder `0..*`)', 'Null bis beliebig viele', 'Ein Kunde kann `*` (Null bis mehrere) Konten haben.'],
    ['`1..*`', 'Mindestens eins bis beliebig viele', 'Ein Chor besteht aus mindestens einem Sänger.'],
  ]),
  tip('Merkhilfe für **Aggregation vs. Komposition**: Frage dich – *„Wenn ich das Ganze zerstöre, existieren die Teile weiter?“* Wird ein **Auto** verschrottet, kann der **Motor** ausgebaut weiterleben ⇒ **Aggregation** (hohle Raute `◇`). Wird ein **Haus** abgerissen, verschwinden die **Wohnungen** darin mit ⇒ **Komposition** (gefüllte Raute `◆`). Die Raute steht immer an der **äußeren Klasse (dem Ganzen)**!'),

  h('3. Übung A3.08: Beziehungen & Multiplizitäten bestimmen'),
  p('In `A3.08_Klassendiagramm_Assoziation.pdf` sind acht Klassenpaare zu klassifizieren. Die folgende Tabelle bietet eine **ergänzende Lösungshilfe** (im Archiv liegt zu A3.08 keine offizielle Musterlösung bei):'),
  table(['Paar aus A3.08', 'Beziehungsart (Ergänzende Lösung)', 'Begründung & typische Multiplizität'], [
    ['a) Chor — Sänger', 'Aggregation (`◇` am Chor)', 'Ein Chor enthält Sänger, aber Sänger existieren auch ohne Chor (`0..*` — `1..*`).'],
    ['b) Ehefrau — Ehemann', 'Bidirektionale Assoziation', 'Beide kennen einander (`1` — `1` bzw. `0..1` — `0..1`).'],
    ['c) Pferd — Tier', 'Vererbung (`▷` bei Tier)', '„ist-ein“-Beziehung: Ein Pferd ist ein spezialisiertes Tier.'],
    ['d) Planet — Sonnensystem', 'Aggregation (`◇` am Sonnensystem) / Komposition', 'Hinweis „kein Exo-Planet“: Jeder Planet gehört zu genau `1` Sonnensystem (`1..*` — `1`).'],
    ['e) Auto — Fahrer', 'Assoziation (oder gerichtet)', 'Ein Fahrer fährt ein Auto (`0..*` — `0..1` / `1`).'],
    ['f) Drehbuch — Film', 'Abhängigkeit / Realisierung (`--▷` zum Drehbuch)', 'Der Film setzt das Drehbuch um bzw. hängt davon ab.'],
    ['g) Sauerstoffflasche — Taucher', 'Abhängigkeit / Aggregation', 'Der Taucher benutzt eine Sauerstoffflasche (`0..*` — `0..1`).'],
    ['h) Paket — Packstation', 'Aggregation (`◇` an der Packstation)', 'Die Packstation enthält vorübergehend Pakete (`*` — `0..1`).'],
  ]),

  h('4. IHK AP1 Frühjahr 2023 (A3.09): Vererbung `Versicherungsobjekt`'),
  p('In der Abschlussprüfung AP1 Frühjahr 2023 (`A3.09_Klassendiagramm_Vererbung_AP1_23f.pdf`, im PDF als Aufgabe 3.10 betitelt) sollen für `KFZ` und `Immobilie` gemeinsame Eigenschaften und Methoden in eine Oberklasse `Versicherungsobjekt` ausgelagert werden:'),
  list(
    '**Gemeinsame Attribute (in Oberklasse `Versicherungsobjekt`):** `neupreis`, `baujahr`, `schadenshoehe`.',
    '**Gemeinsame Methode (einmalig geerbt):** `auszahlen()`.',
    '**Unterschiedlich berechnete Methode:** `restwertBerechnen()` wird in der Oberklasse abstrakt vorgegeben und in `KFZ` sowie `Immobilie` jeweils eigenständig implementiert.',
    '**Spezifische Ergänzungen:** `KFZ` ergänzt `hersteller`, `typschluessel`, `laufleistung`; `Immobilie` ergänzt `wohnflaeche`, `lagebewertung` und `getLagebewertung()`.'
  ),
  illustration(
    'uml-inheritance-versicherung',
    'Ergänzende Musterlösung zu A3.09 (AP1 Frühjahr 2023): Oberklasse Versicherungsobjekt mit Unterklassen KFZ und Immobilie.'
  ),
  insight(
    'Wichtig zur Vererbung in Prüfungen',
    'In der Vererbungshierarchie werden gemeinsame Attribute (`neupreis`, `baujahr`, `schadenshoehe`) **nicht** in den Unterklassen wiederholt – sie werden automatisch von der Oberklasse geerbt. Nur Methoden, deren Umsetzung sich unterscheidet (wie `restwertBerechnen()`), werden in den Unterklassen erneut aufgeführt (Überschreiben / Polymorphie).'
  ),
  note('Das hohle Vererbungsdreieck zeigt immer von der erbenden **Unterklasse** (`KFZ`, `Immobilie`, `LKW`) zur vererbenden **Oberklasse** (`Versicherungsobjekt`, `Auto`).'),

  h('Downloads & Originalquellen'),
  list(
    '[Fachskript T04: Beziehungen zwischen Klassen (PDF)](/resources/uml/text/T04_UML_Assoziation.pdf)',
    '[Übung A3.08: Klassenbeziehungen & Multiplizitäten (PDF)](/resources/uml/uebung/u03_Klassendiagramm/A3.08_Klassendiagramm_Assoziation.pdf)',
    '[IHK-Übung A3.09: Vererbung Versicherungsobjekt AP1 23f (PDF)](/resources/uml/uebung/u03_Klassendiagramm/A3.09_Klassendiagramm_Vererbung_AP1_23f.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-uml-05-comp',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welches Symbol kennzeichnet eine **Komposition** (existenzielle Abhängigkeit wie `Wohnung` in `Haus`)?',
    options: [
      { id: 'a', text: 'Ausgefüllte schwarze Raute an der äußeren Klasse (`Haus`)' },
      { id: 'b', text: 'Hohle weiße Raute an der inneren Klasse (`Wohnung`)' },
      { id: 'c', text: 'Gestrichelter Pfeil mit hohlem Dreieck' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T04: Die gefüllte Raute der Komposition steht immer an der äußeren Klasse (dem Ganzen).',
  },
  {
    id: 'ex-uml-05-inherit',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wohin zeigt der Pfeil mit hohlem Dreieck bei der Vererbung (`LKW` und `Auto`)?',
    options: [
      { id: 'a', text: 'Von der Unterklasse (`LKW`) zur Oberklasse (`Auto`)' },
      { id: 'b', text: 'Von der Oberklasse (`Auto`) zur Unterklasse (`LKW`)' },
      { id: 'c', text: 'In beide Richtungen gleichzeitig' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T04: Die vererbende Klasse (Oberklasse) befindet sich immer an der Pfeilspitze, die erbende am Ende des Pfeils.',
  },
  {
    id: 'ex-uml-05-realize',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Wie unterscheidet sich die **Realisierung** (Interface-Implementierung) optisch von der **Vererbung**?',
    options: [
      { id: 'a', text: 'Realisierung nutzt eine gestrichelte Linie mit hohlem Dreieck; Vererbung nutzt eine durchgezogene Linie mit hohlem Dreieck.' },
      { id: 'b', text: 'Realisierung nutzt eine schwarze Raute.' },
      { id: 'c', text: 'Es gibt keinen optischen Unterschied.' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T04: `Haus --▷ Bauplan` (gestrichelt + hohles Dreieck) vs. `LKW —▷ Auto` (durchgezogen + hohles Dreieck).',
  },
  {
    id: 'ex-uml-05-ap1',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A3.09 (AP1 Frühjahr 2023): Welche drei Attribute wandern in die gemeinsame Oberklasse `Versicherungsobjekt`, und warum taucht `restwertBerechnen()` trotzdem in beiden Unterklassen auf?',
    explanation: 'Ergänzende Lösung: `neupreis`, `baujahr` und `schadenshoehe` sind bei KFZ und Immobilie identisch und gehören in `Versicherungsobjekt`. `restwertBerechnen()` muss in beiden Unterklassen aufgeführt werden, weil die Berechnung für KFZ und Immobilie unterschiedlich erfolgt (Überschreiben).',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-uml-05-aggr-comp',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie unterscheiden sich Aggregation und Komposition inhaltlich und grafisch?',
    correctAnswer: 'Aggregation = hohle Raute (Teile können eigenständig weiterexistieren); Komposition = gefüllte Raute (Teile sind existenziell vom Ganzen abhängig).',
    explanation: 'T04-Beispiele: `Motor ◇— Auto` (Aggregation) vs. `Wohnung ◆— Haus` (Komposition).',
    tags: ['UML', 'Aggregation', 'Komposition'],
  },
  {
    id: 'fc-uml-05-directed',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Was bedeutet eine gerichtete Assoziation `Wähler ──> Partei` laut T04?',
    correctAnswer: 'Der Wähler „kennt“ (referenziert) die Partei, aber die Partei „kennt“ ihre Wähler nicht.',
    explanation: 'Die Klasse am Pfeilende besitzt ein Attribut, das ein Objekt der Partnerklasse referenziert.',
    tags: ['UML', 'Assoziation'],
  },
  {
    id: 'fc-uml-05-depend',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie wird eine Abhängigkeit („benutzt“-Beziehung, z. B. `Handwerker` und `Werkzeug`) dargestellt?',
    correctAnswer: 'Als gestrichelter Pfeil mit offener Pfeilspitze (`-- >`).',
    explanation: 'Aus T04: Eine Klasse benutzt vorübergehend eine andere Klasse und ist von ihr abhängig.',
    tags: ['UML', 'Abhängigkeit'],
  },
]

export const uml05KlassenbeziehungenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'uml',
  title: '5. Klassenbeziehungen – Assoziation, Aggregation, Komposition & Vererbung',
  shortIntro: 'Alle 8 UML-Klassenbeziehungen, Multiplizitäten, Aggregation vs. Komposition und IHK-Vererbung (T04, A3.08, A3.09).',
  order: 5,
  content,
  exercises,
  flashcards,
}
