import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'rechenregeln-operatoren-runden'
const lessonId = 'topic-java-03-rechenregeln-operatoren'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const code = (val: string, language = 'java'): ContentBlock => ({ type: 'code', language, code: val })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Ausdruck (`expression`) und Anweisung (`statement`) unterscheiden sowie Punktrechnung vor Strichrechnung und Linksassoziativität anwenden.',
    'Die Kontextabhängigkeit des `+`-Operators (Addition vs. String-Verkettung) sicher beherrschen.',
    'Ganzzahlige Division (`/`) und den Modulo-Restoperator (`%`) exakt berechnen (`A2.04`, `A2.05`).',
    'Rundungsmethoden (`Math.round`, `Math.floor`, `Math.ceil`) und Kurzschreibweisen (`++`, `--`, `+=`, `-=`, `*=`) sicher einsetzen.'
  ),

  h('1. Rechenregeln & Typ eines Ausdrucks (A_Rechenregeln.java)'),
  p('Ein **Ausdruck** (`expression`, z. B. `5 + 3 * 2`) liefert einen Wert. Eine **Anweisung** (`statement`, z. B. `int a = 5 + 3 * 2;`) führt einen vollständigen Befehl aus.'),
  list(
    '**Klammern vor allem**, dann **Punktrechnung (`*`, `/`, `%`) vor Strichrechnung (`+`, `-`)**.',
    '**Linksassoziativität:** Gleichrangige Operatoren werden von links nach rechts ausgewertet (`8 / 4 / 2` = `(8 / 4) / 2` = `1`).',
    '**Ergebnistyp:** Der Typ eines Rechenausdrucks ist immer gleich dem **größten beteiligten Datentyp** (`preis * 0.19` ist `double`, weil `0.19` ein `double` ist).'
  ),

  h('2. String-Verkettung vs. Addition (B_StringVerkettung.java)'),
  p('Die Wirkung des Pluszeichens `+` ist **kontextabhängig**: Stehen links und rechts Zahlen, wird addiert. Steht auf mindestens einer Seite ein `String`, wird verkettet – das Ergebnis ist ein neuer `String`.'),
  code(
`System.out.println(400 + 76);                    // 476 (Addition)
System.out.println(7 + " Zwerge");               // "7 Zwerge" (Verkettung)
System.out.println(400 + 76 + " Euro");          // "476 Euro" (erst + rechnen, dann verketten)
System.out.println("Preis: " + 400 + 76 + " Euro");
// ACHTUNG! Ausgabe: "Preis: 40076 Euro"
// Linksassoziativität: "Preis: " + 400 -> "Preis: 400", dann + 76 -> "Preis: 40076"!`,
    'java'
  ),
  tip('Merksatz des Dozenten (`B_StringVerkettung.java`): Grundsätzlich sollte **nicht direkt in `System.out.println()` gerechnet** werden – zuerst das Ergebnis in einer Variablen berechnen und anschließend sauber ausgeben!'),

  h('3. Ganzzahlige Division & Modulo-Operator `%` (C_GanzzahligeDivision.java)'),
  p('Teilt man zwei `int`-Werte durcheinander, schneidet Java die Nachkommastellen rigoros ab (es wird **nicht** gerundet!). Der **Modulo-Operator `%`** liefert den ganzzahligen Divisionsrest – er hat nichts mit Prozentrechnung zu tun.'),
  table(['Ausdruck', 'Ergebnis', 'Erklärung'], [
    ['19.0 / 5', '3.8', 'Mindestens ein Operand ist double → Gleitkommadivision'],
    ['19 / 5', '3', 'Beide Operanden sind int → Nachkommaanteil wird abgeschnitten'],
    ['19 % 5', '4', '19 : 5 = 3 Rest 4 (Modulo liefert den Rest)'],
    ['7 / 10', '0', 'Ganzzahlige Division: 10 passt 0-mal in 7'],
  ]),

  h('4. Runden mit `Math` (D_Runden.java) & Abkürzungen (E_Abkuerzen.java)'),
  table(['Methode / Operator', 'Beispiel', 'Ergebnis & Rückgabetyp'], [
    ['Math.round(x)', 'Math.round(3.8) / Math.round(3.2)', '4 / 3 (kaufmännisch gerundet, Typ long)'],
    ['Math.floor(x)', 'Math.floor(3.8) / Math.floor(3.2)', '3.0 / 3.0 (immer abrunden, Typ double)'],
    ['Math.ceil(x)', 'Math.ceil(3.8) / Math.ceil(3.2)', '4.0 / 4.0 (immer aufrunden, Typ double)'],
    ['a++ / a--', 'b = 5; b++;', 'Inkrementieren (+1) bzw. Dekrementieren (-1)'],
    ['+=  -=  *=', 'e += 3; f -= 3; g *= 3;', 'Kurzform für e = e + 3; f = f - 3; g = g * 3;'],
  ]),
  note('In den Praxisübungen `auf2.11` bis `auf2.24` werden diese Operatoren auf kaufmännische und IT-typische Berechnungen angewendet: Währungsumrechnung (`Pfund.java`), `Preissenkung`, `Bruttopreis`, `Vertriebspauschale`, `Kredit`, `Sparvertrag`, `Rabatt`, `Speicherplatz`, `DatenUebertragung` und `OptimaleStueckzahl`.'),

  h('Downloads & Originalquellen'),
  list(
    '[Schreibtischtest A2.04: Modulo & Ganzzahldivision (PDF)](/resources/java/uebung/u02_variable/A2.04_Variable_Schreibtischtest.pdf)',
    '[Schreibtischtest A2.05: Klammern & Rechenregeln (PDF)](/resources/java/uebung/u02_variable/A2.05_Variable_Schreibtischtest.pdf)',
    '[Beispielcode: B_StringVerkettung.java](/resources/java/beispiel/b02_variable/b_rechnen/B_StringVerkettung.java)',
    '[Beispielcode: D_Runden.java](/resources/java/beispiel/b02_variable/b_rechnen/D_Runden.java)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-03-concat',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Was gibt `System.out.println("Preis: " + 400 + 76 + " Euro");` aus?',
    options: [
      { id: 'a', text: 'Preis: 476 Euro' },
      { id: 'b', text: 'Preis: 40076 Euro' },
      { id: 'c', text: 'Compilerfehler wegen gemischter Typen' },
    ],
    correctAnswer: 'b',
    explanation: 'Durch Linksassoziativität wird zuerst `"Preis: " + 400` zum String `"Preis: 400"` verkettet, danach folgt `+ 76` ebenfalls als Verkettung.',
  },
  {
    id: 'ex-java-03-mod',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'easy',
    question: 'Welches Ergebnis liefert der Ausdruck `30 % 7` in Java (aus Schreibtischtest A2.04)?',
    correctAnswer: '2',
    explanation: '7 passt 4-mal in 30 (4 * 7 = 28). Der Divisionsrest ist 30 - 28 = 2.',
  },
  {
    id: 'ex-java-03-div',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'medium',
    question: 'Schreibtischtest A2.04: `a = 30; b = 7; c = a % b; a = b / c; b = b / 10; c = a + b * 5;` — Welchen Wert hat `c` nach Schritt 6?',
    correctAnswer: '3',
    explanation: 'c = 30 % 7 = 2; a = 7 / 2 = 3 (Ganzzahldivision); b = 7 / 10 = 0; c = 3 + 0 * 5 = 3.',
  },
  {
    id: 'ex-java-03-round',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welche Methode rundet `3.2` auf `4.0` auf?',
    options: [
      { id: 'a', text: 'Math.round(3.2)' },
      { id: 'b', text: 'Math.floor(3.2)' },
      { id: 'c', text: 'Math.ceil(3.2)' },
    ],
    correctAnswer: 'c',
    explanation: 'Math.ceil() („ceiling“ = Decke) rundet immer auf die nächstgrößere ganze Zahl (als double) auf.',
  },
  {
    id: 'ex-java-03-a205',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'hard',
    question: 'Schreibtischtest A2.05: `int a = 8; int b = 5; int c = 5 * (a - 2) - (8 % b);` — Welchen Wert hat `c` nach Schritt 3?',
    correctAnswer: '27',
    explanation: '5 * (8 - 2) = 5 * 6 = 30. 8 % 5 = 3. 30 - 3 = 27.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-03-mod',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was berechnet der Modulo-Operator `%` in Java?',
    correctAnswer: 'Den ganzzahligen Divisionsrest einer Division.',
    explanation: 'Beispiel: 19 % 5 = 4 (hat nichts mit Prozentrechnung zu tun).',
    tags: ['Java', 'Operatoren', 'Modulo'],
  },
  {
    id: 'fc-java-03-intdiv',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was passiert bei `19 / 5` im Gegensatz zu `19.0 / 5`?',
    correctAnswer: '19 / 5 ergibt 3 (Nachkommastellen werden abgeschnitten); 19.0 / 5 ergibt 3.8 (double).',
    explanation: 'Bei zwei int-Operanden führt Java immer eine ganzzahlige Division durch.',
    tags: ['Java', 'Division'],
  },
  {
    id: 'fc-java-03-math',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie unterscheiden sich Math.round(), Math.floor() und Math.ceil()?',
    correctAnswer: 'round() rundet kaufmännisch (long), floor() rundet immer ab (double), ceil() rundet immer auf (double).',
    explanation: 'Aus D_Runden.java: Für 3.2 liefert round=3, floor=3.0 und ceil=4.0.',
    tags: ['Java', 'Math', 'Runden'],
  },
  {
    id: 'fc-java-03-inc',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wofür stehen `b++`, `c--` und `e += 3`?',
    correctAnswer: 'b = b + 1 (Inkrement), c = c - 1 (Dekrement), e = e + 3.',
    explanation: 'Aus E_Abkuerzen.java: Kurzschreibweisen für häufige Variablenänderungen.',
    tags: ['Java', 'Operatoren'],
  },
]

export const java03RechnenOperatorenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '3. Rechenregeln, String-Verkettung, Modulo & Runden',
  shortIntro: 'Ausdrücke, Vorrangregeln, Kontextabhängigkeit von +, Ganzzahldivision, Modulo %, Math-Rundung und Kurzoperatoren (b02/b_rechnen).',
  order: 3,
  content,
  exercises,
  flashcards,
}
