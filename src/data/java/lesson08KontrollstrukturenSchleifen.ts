import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'kontrollstrukturen-block-for-while'
const lessonId = 'topic-java-08-kontrollstrukturen-schleifen'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const code = (val: string, language = 'java'): ContentBlock => ({ type: 'code', language, code: val })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Den Gültigkeitsbereich (**Scope**) einer Variablen in geschweiften Blöcken `{ ... }` bestimmen (`Block.java`).',
    'Aufbau und Ablauf der `for`-Schleife (Startwert, Bedingung, Schrittweite) verstehen und Schreibtischtests (`A5.01`–`A5.06`) lösen.',
    'Einfach, zweifach und dreifach geschachtelte `for`-Schleifen planen (`DasGanzeEinMalEins`, `Wochenblatt`, `NewYorkTimes`).',
    'Die kopfgesteuerte `while`-Schleife mit boolescher Bedingung (`!=`) sicher einsetzen (`WhileSchleife.java`).'
  ),

  h('1. Blöcke und Gültigkeitsbereich von Variablen (Block.java)'),
  p('Eine Variable gilt immer nur in dem `{ ... }`-**Block**, in dem (oder für dessen Kopf) sie deklariert wurde – inklusive aller darin liegenden Unterblöcke. Außerhalb dieses Blocks ist sie für den Compiler unbekannt:'),
  code(
`// b05_kontrollstruktur/a_block/Block.java
{
   int i = 42;
   System.out.println(i); // Geht (innerhalb desselben Blocks)
}
// System.out.println(i); // FEHLER! i existiert hier nicht mehr.

int j = 43;
{
   System.out.println(j); // Geht! Unterblock sieht äußere Variablen.
}`,
    'java'
  ),

  h('2. Zählschleife `for` vs. kopfgesteuerte `while`-Schleife'),
  illustration(
    'java-loop-flow',
    'Aufbau der for-Schleife (ForSchleife.java) und der kopfgesteuerten while-Schleife (WhileSchleife.java).'
  ),

  h('3. Einfache und geschachtelte `for`-Schleifen (b_for)'),
  p('Im Beispiel `ForSchleife.java` zählt `i` von 1 bis 13. Im Beispiel `EinMalSieben.java` wird die 7er-Reihe berechnet. Verschachtelt man zwei `for`-Schleifen ineinander (`DasGanzeEinMalEins.java`), durchläuft die **innere Schleife** für jeden einzelnen Schritt der **äußeren Schleife** komplett von 1 bis 10:'),
  code(
`// b05_kontrollstruktur/b_for/DasGanzeEinMalEins.java
for (int faktor = 1; faktor <= 10; faktor++)      // Äußere Schleife: Zeilen
{
   for (int i = 1; i <= 10; i++)                  // Innere Schleife: Spalten
   {
      int ergebnis = i * faktor;
      System.out.printf("%3d ", ergebnis);
   }
   System.out.println();                          // Zeilenumbruch nach jeder Reihe
}`,
    'java'
  ),

  h('4. Die kopfgesteuerte `while`-Schleife (c_while/WhileSchleife.java)'),
  p('Wenn vorab **nicht feststeht**, wie oft wiederholt werden muss (z. B. bis der Benutzer die korrekte PIN eingibt), verwendet man eine `while`-Schleife. Ihre Bedingung ist ein `boolean`-Ausdruck und wird **vor jedem Durchlauf** geprüft:'),
  code(
`// b05_kontrollstruktur/c_while/WhileSchleife.java (Auszug)
int eingabeZahl = 0;
while (eingabeZahl != 4711) // != bedeutet ungleich
{
   System.out.print("Bitte die PIN eingeben: ");
   eingabeText = gepufferterLeser.readLine();
   eingabeZahl = Integer.parseInt(eingabeText);
}
System.out.println("Login Erfolgt..!");`,
    'java'
  ),

  h('5. Übersicht der Übungsaufgaben (u05_kontrollstrucktur: A5.01 – A5.07c & auf5.10)'),
  table(['Aufgabe', 'Programm', 'Schwerpunkt'], [
    ['A5.01 / A5.02', 'Gewinner.java', 'Schreibtischtest einer for-Schleife mit 3 Durchläufen („Hurra!“)'],
    ['A5.03 / A5.04', 'Erfolg.java', 'for-Schleife mit Variable `a` als Obergrenze (`i <= a`)'],
    ['A5.05 / A5.06 / A5.06a', 'Halbieren.java', 'Schreibtischtest mit ganzzahliger Halbierung (`b = b / 2`) + Struktogramm'],
    ['A5.07', 'Hochhaus2.java', 'Mittleres Stockwerk 4-mal per for-Schleife statt Copy-Paste ausgeben'],
    ['A5.07a / A5.07b', 'Wochenblatt.java', 'Zweifach geschachtelte for-Schleife (Hausnummern × Stockwerke) + Struktogramm'],
    ['A5.07c', 'NewYorkTimes.java', 'Dreifach geschachtelte for-Schleife (Avenues × Hausnummern mit Schrittweite 2 × Stockwerke)'],
    ['auf5.10', 'Versteigerung.java', 'Übungsprogramm zur Schleifensteuerung'],
  ]),
  note('Hinweis zum Archiv: Im Ordner `b05_kontrollstruktur/b_for/` befindet sich zusätzlich eine eigenständige Swing-Demo-Datei `ModernTaskManager.java`. Sie gehört nicht zur Konsolen-Schleifenprogression des Dozenten und wird daher nicht als Pflichtstoff der Grundlagenlektion behandelt.'),
  tip('Bei geschachtelten Schleifen (z. B. `NewYorkTimes` mit Avenues 8–11, gerade Hausnummern 14–20, Stockwerke 2–5) multiplizieren sich die Durchläufe: `4 Avenues × 4 Häuser × 4 Stockwerke = 64` Ausgaben!'),

  h('Downloads & Originalquellen'),
  list(
    '[Übung A5.01 / A5.02: Gewinner Schreibtischtest (PDF)](/resources/java/uebung/u05_kontrollstrucktur/A5.01_A5.02_for_verstehen_Schreibtischtest.pdf)',
    '[Übung A5.03 / A5.04: Erfolg Schreibtischtest (PDF)](/resources/java/uebung/u05_kontrollstrucktur/A5.03_A5.04_for_verstehen_Schreibtischtest.pdf)',
    '[Übung A5.05: Halbieren Schreibtischtest (PDF)](/resources/java/uebung/u05_kontrollstrucktur/A5.05_for_verstehen_Schreibtischtest.pdf)',
    '[Übung A5.07: Hochhaus2 mit for (PDF)](/resources/java/uebung/u05_kontrollstrucktur/A5.07_Wiederholung_mit_for.pdf)',
    '[Übung A5.07a / A5.07b: Wochenblatt geschachteltes for (PDF)](/resources/java/uebung/u05_kontrollstrucktur/A5.07a_A5.07b_Geschachteltes_for.pdf)',
    '[Übung A5.07c: NewYorkTimes 3-fach geschachtelt (PDF)](/resources/java/uebung/u05_kontrollstrucktur/A5.07c_Geschachteltes_for_%28Zusatzaufgabe%29.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-08-scope',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wo ist die Zählvariable `i` aus `for (int i = 1; i <= 10; i++) { ... }` gültig?',
    options: [
      { id: 'a', text: 'Nur im Kopf und im zugehörigen Block der for-Schleife' },
      { id: 'b', text: 'Im gesamten Java-Programm inklusive aller anderen Klassen' },
      { id: 'c', text: 'Erst nach dem Ende der for-Schleife' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus Block.java: Eine im Kopf eines Blocks deklarierte Variable gilt ausschließlich für diesen Block.',
  },
  {
    id: 'ex-java-08-halbieren',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'medium',
    question: 'Schreibtischtest A5.05 (`Halbieren`): `a = 6; b = 400;` In jedem der 6 Durchläufe wird `b` ausgegeben und dann `b = b / 2;` (int) gerechnet. Welcher 6. (letzte) Wert wird ausgegeben?',
    correctAnswer: '12',
    explanation: 'Ausgaben: 1: 400, 2: 200, 3: 100, 4: 50, 5: 25, 6: 12 (25 / 2 = 12 wegen Ganzzahldivision).',
  },
  {
    id: 'ex-java-08-nested',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'medium',
    question: 'Wie viele Zahlen gibt `DasGanzeEinMalEins.java` (äußere Schleife 1..10, innere Schleife 1..10) insgesamt aus?',
    correctAnswer: '100',
    explanation: '10 äußere Durchläufe × 10 innere Durchläufe = 100 ausgegebene Produkte.',
  },
  {
    id: 'ex-java-08-while',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wie oft wird der Rumpf einer `while`-Schleife ausgeführt, wenn die Bedingung bereits beim allerersten Prüfen `false` ist?',
    options: [
      { id: 'a', text: '0-mal (sie ist kopfgesteuert)' },
      { id: 'b', text: 'Mindestens 1-mal' },
      { id: 'c', text: 'Unendlich oft' },
    ],
    correctAnswer: 'a',
    explanation: 'Die `while`-Schleife prüft ihre Bedingung vor jedem Durchlauf – ist sie von Anfang an `false`, wird der Rumpf gar nicht betreten.',
  },
  {
    id: 'ex-java-08-nyt',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'hard',
    question: 'A5.07c (`NewYorkTimes`): Wie lautet der `for`-Schleifenkopf, um nur die geraden Hausnummern von 14 bis 20 zu durchlaufen?',
    explanation: 'Ergänzende Lösung: `for (int haus = 14; haus <= 20; haus += 2)` (Startwert 14, Endbedingung `<= 20`, Schrittweite `+ 2`).',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-08-forparts',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Aus welchen drei Abschnitten besteht der Kopf einer `for`-Schleife?',
    correctAnswer: '1. Startwert/Initialisierung, 2. Laufbedingung (Endwert-Prüfung), 3. Schrittweite (Veränderung).',
    explanation: 'Beispiel: `for (int i = 1; i <= 13; i++)`.',
    tags: ['Java', 'for-Schleife'],
  },
  {
    id: 'fc-java-08-neq',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was bedeutet der Vergleichsoperator `!=` in `while (eingabeZahl != 4711)`?',
    correctAnswer: 'Ungleich (wahr, solange beide Werte verschieden sind).',
    explanation: 'Sobald der Benutzer 4711 eingibt, wird `4711 != 4711` zu `false` und die Schleife endet.',
    tags: ['Java', 'while-Schleife', 'Operatoren'],
  },
  {
    id: 'fc-java-08-scope',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Kann ein innerer Unterblock `{ ... }` auf eine Variable zugreifen, die im umschließenden äußeren Block deklariert wurde?',
    correctAnswer: 'Ja – umgekehrt (außen auf eine innere Variable) ist es jedoch nicht erlaubt.',
    explanation: 'Aus Block.java: Variablen sind in ihrem Deklarationsblock und allen Unterblöcken sichtbar.',
    tags: ['Java', 'Block', 'Scope'],
  },
]

export const java08KontrollstrukturenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '8. Kontrollstrukturen – Blöcke, for- & while-Schleifen',
  shortIntro: 'Gültigkeitsbereiche (Block), for-Schleifen, Schreibtischtests, geschachtelte Schleifen und kopfgesteuerte while-Schleifen (b05 / u05).',
  order: 8,
  content,
  exercises,
  flashcards,
}
