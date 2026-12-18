import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'biologisches-und-kuenstliches-neuron'
const lessonId = 'topic-ki-01-biologisches-und-kuenstliches-neuron'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  note(
    'Kurshinweis: Dieser Kurs basiert ausschließlich auf der Unterrichtspräsentation **„Wie funktioniert KI? – Teil 1“** (© 2026 W. Schindler) mit Schwerpunkt auf der Säule **Mathematik**. Ergänzende Erläuterungen werden überall ausdrücklich als solche gekennzeichnet.'
  ),

  h('Lernziele'),
  list(
    'Die Rolle der **Mathematik** als zentrale Säule der Künstlichen Intelligenz (Teil 1) einordnen (Folie 2).',
    'Die historischen Meilensteine von **Ramón y Cajal (1887)**, **McCulloch & Pitts (1943)** und **Frank Rosenblatt (1957)** benennen (Folien 4–10).',
    'Aufbau und Funktionsprinzip eines **biologischen Neurons** (Impulse, Schwellwert, „Feuern“) erklären (Folie 8).',
    'Den **Aktivierungswert (Output)** eines künstlichen Neurons mithilfe der **gewichteten Summe** aus Inputs, Gewichten und Bias berechnen (Folien 11–12).'
  ),

  h('1. Historischer Weg vom biologischen zum künstlichen Neuron'),
  p('Das Säulenmodell auf Folie 2 zeigt, dass **Künstliche Intelligenz** auf mehreren tragenden Säulen ruht – Teil 1 widmet sich vollständig der ersten Säule: **Mathematik**. Ausgangspunkt ist die Frage, wie das biologische Nervensystem Informationen verarbeitet und wie sich diese Logik mathematisch nachbilden lässt.'),
  table(['Jahr', 'Personen', 'Meilenstein laut Präsentation'], [
    ['1887', 'Santiago Ramón y Cajal', 'Erkenntnis: Das Nervensystem besteht aus Milliarden einzelner **Neuronen** (Nervenzellen).'],
    ['1943', 'Warren McCulloch & Walter Pitts', 'Entwicklung eines **mathematischen Modells** für die Schaltungslogik von Nervenzellen („A logical calculus of the ideas immanent in nervous activity“).'],
    ['1957', 'Frank Rosenblatt', 'Bau des **Mark 1 Perceptron** (Sensory Units, Association Units, Response Units) – die erste technische Umsetzung eines lernfähigen künstlichen Neurons.'],
  ]),
  p('Die Folien 5–7 veranschaulichen am Modell von **McCulloch & Pitts**, wie erregende und hemmende Verbindungen zusammenwirken: Aktivieren zwei erregende Eingänge (Neuron 2 und 3) gemeinsam Neuron 4, gibt Neuron 4 ein Signal weiter; ein aktiver hemmender Eingang (Neuron 1) verhindert dagegen das Auslösen von Neuron 4.'),

  h('2. Biologisches Neuron vs. Künstliches Neuron'),
  p('Eine biologische Nervenzelle empfängt über ihre **Dendriten** eingehende Impulse im **Zellkörper** und leitet bei ausreichend starker Erregung ein Signal über das **Axon** (umgeben von der Myelinscheide) bis zu den **Axon-Terminals / Synapsen** weiter. Entscheidend ist das Schwellwertprinzip: **Wenn die Summe der eingehenden Impulse einen bestimmten Schwellwert überschreitet, „feuert“ das Neuron.**'),
  list(
    '**Menschliches Gehirn:** ca. **90 Milliarden Neuronen**, jedes Neuron besitzt mehrere Tausend Synapsen.',
    '**Fadenwurm:** nur **302 Nervenzellen (Neuronen)** – dennoch fähig zu zielgerichtetem Verhalten.'
  ),
  illustration(
    'ki-neuron-comparison',
    'Gegenüberstellung von biologischem Neuron (Folie 8) und künstlichem Neuron mit gewichteter Summe (Folien 11–12).'
  ),

  h('3. Die gewichtete Summe im künstlichen Neuron (Folien 11–12)'),
  p('Ein künstliches Neuron überträgt dieses Prinzip direkt in die Mathematik. Jeder Eingang (`input`) wird mit einem eigenen **Gewicht** (`gewicht`) multipliziert; anschließend werden alle Produkte zusammen mit dem **Bias (Schwellwert)** addiert. Das Ergebnis heißt **Output (Aktivierungswert)** bzw. **gewichtete Summe**:'),
  p('`Output = input1 * gewicht1 + input2 * gewicht2 + input3 * gewicht3 + bias`'),
  table(['Beispiel (Folie)', 'Inputs', 'Gewichte', 'Bias', 'Rechnung (Gewichtete Summe)', 'Ergebnis'], [
    ['Folie 11', '`0`, `1`, `1`', '`4`, `-2`, `7`', '`-3`', '`0*4 + 1*(-2) + 1*7 + (-3) = 0 - 2 + 7 - 3`', '`2 > 0` → **Neuron feuert**'],
    ['Folie 12', '`1`, `1`, `0`', '`4`, `-2`, `7`', '`-3`', '`1*4 + 1*(-2) + 0*7 + (-3) = 4 - 2 + 0 - 3`', '`-1 < 0` → **Neuron feuert nicht**'],
  ]),
  tip('Achte auf das Vorzeichen der Gewichte und des Bias: Ein **negatives Gewicht** (hier `-2`) wirkt hemmend, ein **positives Gewicht** (`4`, `7`) verstärkend. Der **Bias** (`-3`) legt fest, wie hoch die gewichtete Summe der Eingänge mindestens sein muss, damit der Output über `0` steigt.'),

  h('Originalquelle'),
  list(
    '[Präsentation: Wie funktioniert KI? – Teil 1 (PDF, Folien 1–12)](/resources/ki/text/KI_lang_v4_Druckfassung_1.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-ki-01-weighted-sum',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Ein künstliches Neuron hat die Gewichte (4, -2, 7) und den Bias -3. Welchen Output liefert es für die Inputs (1, 1, 0)?',
    options: [
      { id: 'a', text: '-1 (Neuron feuert nicht)' },
      { id: 'b', text: '2 (Neuron feuert)' },
      { id: 'c', text: '5 (Neuron feuert)' },
    ],
    correctAnswer: 'a',
    explanation: 'Originalbeispiel Folie 12: 1*4 + 1*(-2) + 0*7 + (-3) = 4 - 2 + 0 - 3 = -1 < 0. Das Neuron feuert nicht.',
  },
  {
    id: 'ex-ki-01-history',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wer baute 1957 den Mark 1 Perceptron?',
    options: [
      { id: 'a', text: 'Frank Rosenblatt' },
      { id: 'b', text: 'Santiago Ramón y Cajal' },
      { id: 'c', text: 'Warren McCulloch und Walter Pitts' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 10: 1957 baute Frank Rosenblatt den Mark 1 Perceptron. Ramón y Cajal (1887) beschrieb biologische Neuronen, McCulloch & Pitts (1943) das erste mathematische Logikmodell.',
  },
  {
    id: 'ex-ki-01-fire-rule',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Welche mathematische Operation berechnet der Kern eines künstlichen Neurons in Teil 1 der Präsentation?',
    options: [
      { id: 'a', text: 'Die gewichtete Summe aller Inputs plus Bias' },
      { id: 'b', text: 'Den Durchschnitt aller Gewichte ohne Inputs' },
      { id: 'c', text: 'Das Produkt aller Inputs geteilt durch den Bias' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 11: Output (Aktivierungswert) = input1 * gewicht1 + input2 * gewicht2 + input3 * gewicht3 + bias.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-ki-01-cajal',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche Erkenntnis formulierte Ramón y Cajal im Jahr 1887?',
    correctAnswer: 'Das Nervensystem besteht aus Milliarden einzelner Neuronen (Nervenzellen).',
    explanation: 'Folie 4 der Präsentation „Wie funktioniert KI? – Teil 1“.',
    tags: ['KI', 'Geschichte', 'Biologisches Neuron'],
  },
  {
    id: 'fc-ki-01-mcculloch-pitts',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Was entwickelten Warren McCulloch und Walter Pitts im Jahr 1943?',
    correctAnswer: 'Ein mathematisches Modell für die Schaltungslogik von Nervenzellen.',
    explanation: 'Folie 5–7: Ihr Modell bildet erregende und hemmende Signale an Nervenzellen logisch ab.',
    tags: ['KI', 'Geschichte', 'Neuron'],
  },
  {
    id: 'fc-ki-01-rosenblatt',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was baute Frank Rosenblatt im Jahr 1957?',
    correctAnswer: 'Den Mark 1 Perceptron.',
    explanation: 'Folie 10: Erste technische Realisierung eines künstlichen Neurons mit Sensory, Association und Response Units.',
    tags: ['KI', 'Perceptron', 'Geschichte'],
  },
  {
    id: 'fc-ki-01-weighted-sum',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie lautet die Formel für die gewichtete Summe eines künstlichen Neurons mit drei Eingängen?',
    correctAnswer: 'Output = input1 * gewicht1 + input2 * gewicht2 + input3 * gewicht3 + bias',
    explanation: 'Folie 11: Ist der Aktivierungswert größer als 0, feuert das Neuron.',
    tags: ['KI', 'Gewichtete Summe', 'Formel'],
  },
  {
    id: 'fc-ki-01-bias',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche Funktion hat der Bias in einem künstlichen Neuron?',
    correctAnswer: 'Er dient als Schwellwert, der zur gewichteten Summe der Eingänge addiert wird.',
    explanation: 'Folien 11–12: Ein negativer Bias (z. B. -3) verschiebt die Schwelle, ab der das Neuron feuert.',
    tags: ['KI', 'Bias', 'Schwellwert'],
  },
]

export const ki01NeuronGrundlagenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'ki',
  title: '1. Vom biologischen zum künstlichen Neuron',
  shortIntro: 'Historische Meilensteine (1887–1957), Aufbau biologischer Nervenzellen und die gewichtete Summe im künstlichen Neuron (Folien 1–12).',
  order: 1,
  content,
  exercises,
  flashcards,
}
