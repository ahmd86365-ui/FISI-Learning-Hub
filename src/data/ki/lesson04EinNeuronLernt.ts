import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'ein-neuron-lernt'
const lessonId = 'topic-ki-04-ein-neuron-lernt'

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
    'Das **Heizungsbeispiel** als kleinstmögliches Neuronales „Netz“ (1 Eingang, 1 Ausgang, `b = -3`) beschreiben (Folien 24–26).',
    'Alle **8 Lernschritte** mit den Originalwerten (`x = 2`, `y = 1`, Start `w = 5`, `lernrate = 0,05`) vollständig und rechnerisch korrekt durchführen (Folien 27–41).',
    'Die **Steigungsfunktion `C\'(w)`** aus der quadratischen Fehlerfunktion `C(w) = (y - a)² * 0,5` per Kettenregel herleiten (Folien 35–36).',
    'Die schrittweise Annäherung über mehrere **Epochen** bis `w = 2` sowie den **Test nach dem Lernen** nachvollziehen (Folien 42–48).'
  ),

  h('1. Das Heizungsbeispiel – kleinstmögliches Neuronales Netz (Folien 24–26)'),
  p('Um das maschinelle Lernen vollständig durchrechnen zu können, nutzt die Präsentation das kleinstmögliche Neuronale „Netz“: **ein Neuron mit einem Eingang und einem Ausgang**:'),
  list(
    'Ein Sensor misst die Temperatur in **° Celsius** (`Input x`) und übergibt den Wert an das Neuron.',
    'Das Neuron berechnet seinen **Output `a` (Aktivierungswert)** und steuert damit die Heizung.',
    'Ein **Output von `1` oder größer** schaltet die Heizung an.',
    'Der **Bias `b`** wird willkürlich auf **`-3`** gesetzt. Das **Gewicht `w`** soll vom Neuron **gelernt** werden.'
  ),

  h('2. Die 8 Lernschritte im Detail (Folien 27–41)'),
  table(['Schritt', 'Bezeichnung (Original)', 'Formel / Regel', 'Konkrete Rechnung im Beispiel'], [
    ['**1**', 'Trainingsdaten erstellen', 'Eingang `x` und gewünschten `Soll-Output y` festlegen', '`Input x = 2`, `Soll-Output y = 1`'],
    ['**2**', 'Zu erlernende Werte initialisieren', 'Zufallswert (Würfel) für das Gewicht `w` wählen', '`w = 5` (Startwert)'],
    ['**3**', 'IstOutput berechnen', '`a = Input * Gewicht + Bias = x * w + b`', '`a = 2 * 5 + (-3) = 7`'],
    ['**4**', 'Fehlerfunktion bestimmen', '`c = (SollOutput - IstOutput)² * 0,5 = (y - a)² * 0,5`', 'Quadratische Funktion (Parabel `C(w)`)'],
    ['**5**', 'Aktuellen Fehler berechnen', 'Werte `y = 1` und `a = 7` einsetzen', '`c = (1 - 7)² * 0,5 = 36 * 0,5 = 18`'],
    ['**6**', 'Steigungsfunktion ermitteln', 'Ableitung `C\'(w)` per Kettenregel (Details unten)', '`C\'(w) = (IstOutput - SollOutput) * Input`'],
    ['**7**', 'Aktuelle Steigung berechnen', 'Aktuellen `IstOutput = 7`, `SollOutput = 1`, `Input = 2` einsetzen', '`C\'(5) = (7 - 1) * 2 = 12`'],
    ['**8**', 'Zu erlernende Werte verbessern (update)', '`w_neu = w_alt - C\'(w_alt) * lernrate` (`lernrate = 0,05`)', '`w_neu = 5 - 12 * 0,05 = 5 - 0,6 = 4,4`'],
  ]),

  h('Herleitung der Steigungsfunktion C\'(w) in Schritt 6 (Folien 35–36)', 3),
  p('Warum steht in der Fehlerfunktion der Faktor `* 0,5`? Genau deshalb, damit sich beim Ableiten die `2` aus der äußeren Ableitung elegant wegkürzt! Die schrittweise Umformung auf Folien 35–36 lautet:'),
  list(
    '`C(w) = (SollOutput - IstOutput)² * 0,5`',
    '`C(w) = (y - (x*w + b))² * 0,5 = (y - x*w - b)² * 0,5`',
    'Kettenregel: `C\'(w) = äußere Ableitung * innere Ableitung * 0,5`',
    '`C\'(w) = 2 * (y - x*w - b) * (-x) * 0,5` (`2 * 0,5 = 1` kürzt sich weg)',
    '`C\'(w) = (y - (x*w + b)) * (-x) = (SollOutput - IstOutput) * (-Input)`',
    'Minuszeichen in die Klammer ziehen: `C\'(w) = (IstOutput - SollOutput) * Input`'
  ),

  illustration(
    'ki-error-parabola',
    'Quadratische Fehlerfunktion C(w) mit Startpunkt (w = 5, c = 18, Steigung 12) und erstem Update-Schritt auf w = 4,4 (Folien 32–45).'
  ),

  h('3. Wiederholung über Epochen & Lernkurve (Folien 42–46)'),
  p('Ab jetzt werden die **Schritte 3, 5, 7 und 8 wiederholt** (jeder Durchlauf heißt **Epoche**). Schon im zweiten Durchlauf mit `w = 4,4` ist der Fehler deutlich kleiner, und die Steigung sinkt von `12` auf `9,6`:'),
  table(['Epoche', 'Gewicht w', 'Ist-Output a = 2·w - 3', 'Fehler c = (1 - a)² · 0,5', 'Steigung C\'(w) = (a - 1)·2', 'Neues Gewicht w_neu'], [
    ['0 (Start)', '`5,00`', '`7,00`', '`18,00`', '`12,0` (Folie 38)', '`5,00 - 12,0 * 0,05 = 4,40`'],
    ['1', '`4,40`', '`5,80`', '`11,52`', '`9,6` (Folie 43)', '`4,40 - 9,6 * 0,05 = 3,92`'],
    ['2', '`3,92`', '`4,84`', '`7,37`', '`7,68 ≈ 7,7` (Folie 44)', '`3,92 - 7,68 * 0,05 = 3,536`'],
    ['3', '`3,54`', '`4,07`', '`4,72`', '`6,14 ≈ 6,1` (Folie 45)', '`3,536 - 6,144 * 0,05 = 3,229`'],
    ['30', '**`2,00`**', '**`1,00`**', '**`0,00`**', '**`0,0`**', 'Optimaler Wert erreicht (Folie 46)'],
  ]),
  illustration(
    'ki-learning-curve',
    'Lernkurve nach Folie 46: Das Gewicht w konvergiert innerhalb von 30 Epochen gegen den optimalen Wert w = 2.'
  ),

  h('4. Test NACH dem Lernen (Folien 47–48)'),
  p('Nach 30 Epochen wird das gelernte Gewicht **`w = 2`** am Trainingsfall (`x = 2`, `b = -3`) getestet:'),
  p('`Ist-Output a = Input * Gewicht + Bias = 2 * 2 + (-3) = 1` → stimmt exakt mit `Soll-Output y = 1` überein!'),
  tip('Prüfungstipp: Die **Lernrate** (`0,05`) skaliert die Schrittweite. Durch `w_neu = w_alt - Steigung * lernrate` sind die Schritte bei großer Steigung (`12`) zunächst groß (`-0,6`) und werden in der Nähe des Minimums automatisch immer kleiner, sodass das Verfahren sauber auf `w = 2` einpendelt.'),
  note('Die Zwischenwerte in der Epochen-Tabelle (ab Epoche 1) entsprechen exakt der Rekursion aus den Folien 42–46 (auf den Folien 43–45 sind die Steigungen auf eine Nachkommastelle gerundet: `9,6`, `7,7`, `6,1`).'),

  h('Originalquelle'),
  list(
    '[Präsentation: Wie funktioniert KI? – Teil 1 (PDF, Folien 23–48)](/resources/ki/text/KI_lang_v4_Druckfassung_1.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-ki-04-error-calc',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Heizungsbeispiel (Folie 33): Soll-Output y = 1, Ist-Output a = 7. Wie groß ist der Fehler c = (y - a)² * 0,5?',
    options: [
      { id: 'a', text: '18' },
      { id: 'b', text: '36' },
      { id: 'c', text: '6' },
    ],
    correctAnswer: 'a',
    explanation: 'c = (1 - 7)² * 0,5 = (-6)² * 0,5 = 36 * 0,5 = 18.',
  },
  {
    id: 'ex-ki-04-slope-calc',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Heizungsbeispiel (Folie 37): Mit C\'(w) = (IstOutput - SollOutput) * Input, IstOutput = 7, SollOutput = 1 und Input = 2 – wie groß ist die aktuelle Steigung C\'(5)?',
    options: [
      { id: 'a', text: '12' },
      { id: 'b', text: '-12' },
      { id: 'c', text: '6' },
    ],
    correctAnswer: 'a',
    explanation: 'C\'(5) = (7 - 1) * 2 = 6 * 2 = 12.',
  },
  {
    id: 'ex-ki-04-update-calc',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Heizungsbeispiel (Folie 39): w_alt = 5, Steigung = 12, lernrate = 0,05. Welchen Wert hat w_neu = w_alt - Steigung * lernrate?',
    options: [
      { id: 'a', text: '4,4' },
      { id: 'b', text: '5,6' },
      { id: 'c', text: '4,95' },
    ],
    correctAnswer: 'a',
    explanation: 'w_neu = 5 - 12 * 0,05 = 5 - 0,6 = 4,4.',
  },
  {
    id: 'ex-ki-04-next-step',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'hard',
    question: 'Zweiter Durchlauf (Folie 43): Das neue Gewicht ist w = 4,4 (bei x = 2, b = -3, y = 1). Welche Steigung C\'(4,4) ergibt sich?',
    options: [
      { id: 'a', text: '9,6' },
      { id: 'b', text: '12,0' },
      { id: 'c', text: '4,8' },
    ],
    correctAnswer: 'a',
    explanation: 'Zuerst Ist-Output: a = 2 * 4,4 + (-3) = 5,8. Dann Steigung: C\'(4,4) = (5,8 - 1) * 2 = 4,8 * 2 = 9,6.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-ki-04-error-fn',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie lautet die quadratische Fehlerfunktion im Heizungsbeispiel (Folie 31)?',
    correctAnswer: 'c = (SollOutput - IstOutput)² * 0,5  bzw.  c = (y - a)² * 0,5',
    explanation: 'Durch das Quadrieren sind alle Fehler >= 0 und bilden eine Parabel mit eindeutigem Minimum. Der Faktor 0,5 vereinfacht die Ableitung.',
    tags: ['KI', 'Fehlerfunktion', 'Formel'],
  },
  {
    id: 'fc-ki-04-derivative',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie lautet die vereinfachte Steigungsfunktion C\'(w) im Heizungsbeispiel (Folie 36)?',
    correctAnswer: 'C\'(w) = (IstOutput - SollOutput) * Input',
    explanation: 'Hergeleitet über die Kettenregel: 2 * (y - x*w - b) * (-x) * 0,5 = (a - y) * x.',
    tags: ['KI', 'Steigungsfunktion', 'Ableitung'],
  },
  {
    id: 'fc-ki-04-update-rule',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie lautet die Update-Formel zur Verbesserung des Gewichts w (Folie 39)?',
    correctAnswer: 'w_neu = w_alt - C\'(w_alt) * lernrate',
    explanation: 'Im Beispiel mit w_alt = 5, C\'(5) = 12 und lernrate = 0,05 ergibt sich w_neu = 4,4.',
    tags: ['KI', 'Update', 'Lernrate'],
  },
  {
    id: 'fc-ki-04-epoch',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Nach wie vielen Epochen erreicht das Gewicht w im Heizungsbeispiel den optimalen Wert w = 2 (Folie 46)?',
    correctAnswer: 'Nach 30 Epochen.',
    explanation: 'Test nach dem Lernen (Folie 48): a = 2 * 2 + (-3) = 1 = Soll-Output y.',
    tags: ['KI', 'Epoche', 'Lernkurve'],
  },
]

export const ki04EinNeuronLerntTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'ki',
  title: '4. Ein Neuron lernt: Heizungsbeispiel, Fehlerfunktion & Gewicht-Update',
  shortIntro: 'Alle 8 Lernschritte am 1-Eingang-Neuron (Heizung), Ableitung der Fehlerfunktion, Gewicht-Update mit Lernrate 0,05 und Lernkurve (Folien 23–48).',
  order: 4,
  content,
  exercises,
  flashcards,
}
