import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'steigung-und-gradientenabstieg'
const lessonId = 'topic-ki-03-steigung-und-gradientenabstieg'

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
    'Die **Landstraßen-Analogie** („Gasthaus Zur Mühle“ im Tal, Folien 17–22) als anschauliche Vorbereitung auf das Lernen eines Neurons verstehen.',
    'Prozentuale Steigungs- und Gefälleangaben (`30 %`, `-30 %`) sicher in **Dezimalzahlen** (`0,3`, `-0,3`) umrechnen (Folien 20–21).',
    'Die **zwei zentralen Informationen** einer Steigung (**Richtung** über das Vorzeichen und **Entfernung zum Ziel** über den Betrag) korrekt interpretieren (Folie 22).'
  ),

  h('1. Die Landstraße zum „Gasthaus Zur Mühle“ (Folien 17–19)'),
  p('Bevor ein Neuron seine Gewichte selbstständig lernen kann, führt die Präsentation in Abschnitt 4 (**Steigung**) eine anschauliche Analogie ein: Ein Wanderer geht entlang einer Landstraße (als **Einbahnstraße** von links nach rechts gedacht, von `km 16` bis `km 22`) und sucht das **Gasthaus Zur Mühle**, das genau am tiefsten Punkt im Tal liegt.'),
  p('Entlang der Straße stehen Verkehrszeichen mit Gefälle- und Steigungsangaben: links vom Gasthaus geht es bergab (`30 %`, `20 %`, `10 %` Gefälle), rechts vom Gasthaus geht es bergauf (`10 %`, `20 %`, `30 %` Steigung).'),
  illustration(
    'ki-slope-road-analogy',
    'Landstraßen-Analogie (Folien 18–22): Gefälle und Steigung zeigen Richtung und Entfernung zum Minimum.'
  ),

  h('2. Umrechnung von Prozent in Dezimalzahlen (Folien 20–21)'),
  p('Das Wort **Prozent** bedeutet wörtlich „pro zent = pro 100“ (`durch 100`). Auf `100 m` waagerechte Strecke steigt oder fällt die Straße um `30 m` – auf `1` Einheit waagerecht also um `0,3` bzw. `-0,3`:'),
  table(['Angabe auf Schild', 'Bedeutung auf 100 m', 'Umrechnung', 'Steigung als Zahl'], [
    ['`30 %` Steigung (bergauf)', '`+30 m` Höhe auf `100 m`', '`30 / 100`', '**`+0,3`**'],
    ['`30 %` Gefälle (bergab)', '`minus 30 m` Höhe auf `100 m`', '`-30 / 100`', '**`-0,3`**'],
    ['`20 %` / `10 %` Gefälle', '`-20 m` / `-10 m` auf `100 m`', '`-20 / 100` bzw. `-10 / 100`', '**`-0,2`** bzw. **`-0,1`**'],
    ['`10 %` / `20 %` Steigung', '`+10 m` / `+20 m` auf `100 m`', '`10 / 100` bzw. `20 / 100`', '**`+0,1`** bzw. **`+0,2`**'],
  ]),

  h('3. Zwei Informationen in der Steigung (Folie 22)'),
  p('Selbst wenn der Wanderer das Gasthaus im Nebel nicht sieht, verrät ihm das aktuelle Steigungsschild genau **zwei Informationen**:'),
  list(
    '**1.) Die Richtung (Vorzeichen):** Ist das Vorzeichen **negativ** (z. B. `-0,3`), muss er in die **positive Richtung** (nach rechts) gehen. Ist das Vorzeichen **positiv** (z. B. `+0,3`), muss er in die **negative Richtung** (nach links) gehen.',
    '**2.) Die Entfernung zum Ziel (Betrag):** Ist der Betrag **groß** (z. B. `0,3`), ist das Ziel noch weit entfernt → **große Schritte**. Ist der Betrag **klein** (z. B. `0,1`), ist er schon dicht am Ziel → **kleine Schritte**.'
  ),
  tip('Merksatz für Lektion 4: Genau dieses Prinzip nutzt die Update-Formel `w_neu = w_alt - Steigung * lernrate`! Durch das **Minuszeichen** bewegt sich das Gewicht automatisch entgegen dem Vorzeichen der Steigung bergab ins Tal (Minimum der Fehlerfunktion).'),
  note('Hinweis: In der Präsentation wird das Konzept anschaulich über „Steigung“ eingeführt; in der Fachliteratur wird dieses schrittweise Bergabgehen auf der Fehlerkurve auch als **Gradientenabstieg** („Gradient Descent“) bezeichnet (ergänzender Fachbegriff).'),

  h('Originalquelle'),
  list(
    '[Präsentation: Wie funktioniert KI? – Teil 1 (PDF, Folien 17–22)](/resources/ki/text/KI_lang_v4_Druckfassung_1.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-ki-03-direction',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'In der Landstraßen-Analogie (Folie 22) misst der Wanderer eine positive Steigung (+0,2). In welche Richtung muss er gehen, um ins Tal (Minimum) zu gelangen?',
    options: [
      { id: 'a', text: 'In die negative Richtung (nach links, bergab)' },
      { id: 'b', text: 'In die positive Richtung (nach rechts, bergauf)' },
      { id: 'c', text: 'Er steht bereits im Minimum und bleibt stehen' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 22: Wenn das Vorzeichen positiv ist, muss der Wanderer in die negative Richtung gehen, um das Tal zu erreichen.',
  },
  {
    id: 'ex-ki-03-magnitude',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welche Information liefert der Betrag der Steigung (z. B. 0,3 im Vergleich zu 0,1)?',
    options: [
      { id: 'a', text: 'Die Entfernung zum Ziel: großer Betrag bedeutet weit entfernt (große Schritte), kleiner Betrag bedeutet dicht am Ziel (kleine Schritte).' },
      { id: 'b', text: 'Die Anzahl der Neuronen im Netz.' },
      { id: 'c', text: 'Ob der Bias positiv oder negativ ist.' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 22: Großer Betrag → Ziel noch weit entfernt → große Schritte; kleiner Betrag → dicht am Ziel → kleine Schritte.',
  },
  {
    id: 'ex-ki-03-percent',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wie lautet das Gefälle von 30 % als Dezimalzahl (Folie 21)?',
    options: [
      { id: 'a', text: '-0,3' },
      { id: 'b', text: '+0,3' },
      { id: 'c', text: '-3,0' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 21: Bei 30 % Gefälle sinkt die Straße auf 100 m um minus 30 m; -30 / 100 = -0,3.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-ki-03-two-infos',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche zwei Informationen enthält die Steigung für den Wanderer in der Landstraßen-Analogie (Folie 22)?',
    correctAnswer: '1. Die Richtung (über das Vorzeichen) und 2. die Entfernung zum Ziel bzw. Schrittgröße (über den Betrag).',
    explanation: 'Negatives Vorzeichen → positive Richtung; positives Vorzeichen → negative Richtung. Großer Betrag → große Schritte; kleiner Betrag → kleine Schritte.',
    tags: ['KI', 'Steigung', 'Analogie'],
  },
  {
    id: 'fc-ki-03-percent-conversion',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie rechnet man 30 % Steigung bzw. 30 % Gefälle in eine Dezimalzahl um (Folien 20–21)?',
    correctAnswer: '30 % = 30 / 100 = 0,3 (Steigung) bzw. -30 / 100 = -0,3 (Gefälle).',
    explanation: 'Prozent bedeutet „pro 100“.',
    tags: ['KI', 'Steigung', 'Mathematik'],
  },
  {
    id: 'fc-ki-03-sign-rule',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Warum bewegt sich ein Lernverfahren immer entgegen dem Vorzeichen der Steigung?',
    correctAnswer: 'Weil eine positive Steigung bergauf zeigt (Minimum liegt links/negativ) und eine negative Steigung bergab zeigt (Minimum liegt rechts/positiv).',
    explanation: 'Genau das bewirkt das Minuszeichen in der späteren Update-Regel w_neu = w_alt - C\'(w_alt) * lernrate.',
    tags: ['KI', 'Steigung', 'Minimum'],
  },
]

export const ki03SteigungAnalogieTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'ki',
  title: '3. Steigung als Wegweiser zum Minimum (Landstraßen-Analogie)',
  shortIntro: 'Wie Vorzeichen (Richtung) und Betrag (Entfernung) einer Steigung das kleinstmögliche Fehler-Tal finden (Folien 17–22).',
  order: 3,
  content,
  exercises,
  flashcards,
}
