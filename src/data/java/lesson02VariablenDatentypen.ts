import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'variablen-datentypen-konvertierung'
const lessonId = 'topic-java-02-variablen-datentypen'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const code = (val: string, language = 'java'): ContentBlock => ({ type: 'code', language, code: val })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const insight = (title: string, text: string): ContentBlock => ({ type: 'insight', title, text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Eine Variable als „Behälter“ mit festem Typ und fester Bezeichnung verstehen (`Deklaration`, `Zuweisung`, `Initialisierung`).',
    'Die sieben zentralen Datentypen aus `B_Datentypen.java` (`int`, `long`, `float`, `double`, `boolean`, `char`, `String`) sicher auswählen.',
    'Literale und deren Standardtypen (`int` für Ganzzahlen, `double` für Kommazahlen) sowie Suffixe (`L`, `F`) richtig einsetzen.',
    'Automatische Typkonvertierung (`int` → `long` → `double`) nachvollziehen und Schreibtischtests (`A2.01`–`A2.03`) fehlerfrei lösen.'
  ),

  h('1. Variable: Behälter, Deklaration, Zuweisung & Initialisierung (A_Variable.java)'),
  p('Eine Variable ist ein **„Behälter“** im Arbeitsspeicher. Sie hat einen **Typ** und eine **Bezeichnung** – beide werden bei der **Deklaration** festgelegt und können sich danach nicht mehr ändern. Nur der **Wert** (Inhalt des Behälters) kann sich durch Zuweisungen ändern.'),
  list(
    '**Bezeichner-Regel:** Muss mit einem Buchstaben oder Unterstrich `_` beginnen und darf danach auch Ziffern enthalten.',
    '**Konvention (`kamelHoeckerSchreibweise`):** Variablennamen beginnen mit einem Kleinbuchstaben; weitere Wortteile werden großgeschrieben (z. B. `lagerbestand`, `weinFlasche`).',
    '**Zuweisung (`=`):** Wirkt immer **von rechts nach links**! Die allererste Zuweisung an eine Variable nennt man **Initialisierung**.'
  ),
  code(
`int gehalt;             // DEKLARATION (Typ int = ganze Zahl)
gehalt = 2000;          // INITIALISIERUNG (erste Zuweisung, rechts -> links)

System.out.println("gehalt"); // Gibt den Text "gehalt" aus!
System.out.println(gehalt);   // Gibt den WERT 2000 aus!

gehalt = 1200;          // Zweite Zuweisung überschreibt 2000 mit 1200
int praemie = 300;      // Deklaration + Initialisierung in einer Zeile`,
    'java'
  ),

  h('2. Die wichtigsten Datentypen und Literale (B_Datentypen.java)'),
  p('Ein Wert, der direkt im Programmcode angegeben wird (z. B. `120`, `"Beamer"`, `true`), heißt **Literal**. Jedes Zahlenliteral hat automatisch einen Standardtyp: ganze Zahlen sind `int`, Kommazahlen sind `double`.'),
  table(['Datentyp', 'Art & Speicher', 'Wertebereich / Genauigkeit', 'Beispiel aus B_Datentypen.java'], [
    ['int', 'Ganze Zahl, signiert, 4 Byte', 'ca. −2 Mrd. bis +2 Mrd.', 'int lagerbestand = 120;'],
    ['long', 'Ganze Zahl, signiert, 8 Byte', 'sehr große Ganzzahlen (Suffix L)', 'long artikelNr = 9876543210L;'],
    ['float', 'Kommazahl (Dezimalpunkt), 4 Byte', 'ca. 8 Stellen dezimal (Suffix F)', 'float rabattsatz = 2.5F;'],
    ['double', 'Kommazahl (Dezimalpunkt), 8 Byte', 'ca. 16 Stellen Genauigkeit', 'double listenpreis = 389.95;'],
    ['boolean', 'Logischer Wahrheitswert', 'true oder false', 'boolean exporterlaubnis = true;'],
    ['char', 'Unicode-Zeichen, 2 Byte, unsigniert', '0 bis 65535 (z. B. 70 = \'F\')', "char lagerkategorie = 'A';"],
    ['String', 'Referenztyp (Zeichenkette)', 'beliebiger Text in "..."', 'String artikelbezeichnung = "Beamer";'],
  ]),
  note('Beachte bei `char`: Ein `char` speichert intern eine nicht-signierte 16-Bit-Zahl von `0` bis `65535`. Deshalb ist `char artikelgruppe = 70;` erlaubt (ergibt `\'F\'`), aber `char serienNr = 65536;` führt zu einem Compilerfehler!'),

  h('3. Automatische Typkonvertierung: Glas, Flasche, Fass (C_TypKonvertierung.java)'),
  p('Der Dozent veranschaulicht die Typkompatibilität über Gefäßgrößen: Ein kleines Gefäß (`int` = `weinGlas`, 4 Byte) passt problemlos in ein größeres (`long` = `weinFlasche`, 8 Byte), und dieses wiederum in `double` (`weinFass`). Die umgekehrte Richtung lehnt der Compiler als „Inkompatible Typen“ ab.'),
  illustration(
    'java-type-conversion',
    'Automatische Typkonvertierung (int → long → double) nach C_TypKonvertierung.java.'
  ),
  tip('Achtung bei der Umwandlung sehr großer `long`-Werte in `double`: `Long.MAX_VALUE` (19 Stellen) passt zwar ohne Compilerfehler in `double`, aber weil `double` nur ca. 16 Dezimalstellen exakt darstellt, gehen die letzten Stellen durch Rundung verloren!'),

  h('4. Schreibtischtest richtig durchführen (A2.01 – A2.03)'),
  p('Beim **Schreibtischtest** verfolgst du Zeile für Zeile per Hand, welchen Wert jede Variable nach jedem Schritt besitzt, und notierst am Ende die genaue Konsolenausgabe.'),
  code(
`// A2.01_Variable_Schreibtischtest.pdf (A_ZweiVariablen.java)
int a;
int b;
a = 200; // Schritt 1: a = 200
b = 800; // Schritt 2: b = 800
b = a;   // Schritt 3: b übernimmt Wert von a -> b = 200 (a bleibt 200!)
a = 100; // Schritt 4: a = 100 (b bleibt 200!)
System.out.println(a); // Ausgabe: 100
System.out.println(b); // Ausgabe: 200`,
    'java'
  ),
  insight(
    'Ergänzende Lösung zu A2.03 (Typische Klausurfalle!)',
    'In `A2.03` (`C_DreiVariablen`) steht die Zeile `System.out.println("b");` – durch die Anführungszeichen wird das Zeichen `b` statt des Variablenwerts `99` ausgegeben! Die vier Ausgaben von `C_DreiVariablen` lauten daher: `30`, `70`, `b`, `70`.'
  ),

  h('Downloads & Originalquellen'),
  list(
    '[Schreibtischtest A2.01: A_ZweiVariablen (PDF)](/resources/java/uebung/u02_variable/A2.01_Variable_Schreibtischtest.pdf)',
    '[Schreibtischtest A2.02: B_DreiVariablen (PDF)](/resources/java/uebung/u02_variable/A2.02_Variable_Schreibtischtest.pdf)',
    '[Schreibtischtest A2.03: C_DreiVariablen (PDF)](/resources/java/uebung/u02_variable/A2.03_Variable_Schreibtischtest.pdf)',
    '[Übungsblatt A2.06 – A2.10: Programme erfassen & prüfen (PDF)](/resources/java/uebung/u02_variable/A2.06_bis_2.10_Variable.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-02-init',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wie bezeichnet man die allererste Wertzuweisung an eine zuvor deklarierte Variable?',
    options: [
      { id: 'a', text: 'Deklaration' },
      { id: 'b', text: 'Initialisierung' },
      { id: 'c', text: 'Typkonvertierung' },
      { id: 'd', text: 'Dokumentation' },
    ],
    correctAnswer: 'b',
    explanation: 'Aus A_Variable.java: Die erste Zuweisung an eine Variable bezeichnet man als Initialisierung.',
  },
  {
    id: 'ex-java-02-literal',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Warum erfordert die Zeile `float rabattsatz = 2.5F;` das Suffix `F`?',
    options: [
      { id: 'a', text: 'Weil jedes Kommazahl-Literal in Java standardmäßig den Typ double hat und double nicht automatisch in float passt.' },
      { id: 'b', text: 'Weil float nur ganze Zahlen ohne Suffix erlaubt.' },
      { id: 'c', text: 'Weil F für „Formatierung“ steht.' },
    ],
    correctAnswer: 'a',
    explanation: 'Kommazahlen-Literale haben in Java automatisch den Standardtyp double (8 Byte), der nicht implizit in float (4 Byte) passt.',
  },
  {
    id: 'ex-java-02-conv',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Welche Zuweisung akzeptiert der Java-Compiler aus `C_TypKonvertierung.java` OHNE Fehler?',
    options: [
      { id: 'a', text: 'int weinGlas = weinFlasche; (long -> int)' },
      { id: 'b', text: 'long weinFlasche = weinFass; (double -> long)' },
      { id: 'c', text: 'long weinFlasche = weinGlas; (int -> long)' },
    ],
    correctAnswer: 'c',
    explanation: '4 Byte einer int passen automatisch in 8 Byte einer long. Die umgekehrten Zuweisungen lehnt der Compiler wegen möglichen Datenverlusts ab.',
  },
  {
    id: 'ex-java-02-a202',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'medium',
    question: 'Schreibtischtest A2.02 (`B_DreiVariablen`): `a=200; b=800; c=a-b; a=b; b=42; c=c+500;` — Welchen Endwert hat die Variable `c`?',
    correctAnswer: '-100',
    explanation: 'Schritt 3: c = 200 - 800 = -600. Schritt 6: c = -600 + 500 = -100.',
  },
  {
    id: 'ex-java-02-a203',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'Schreibtischtest A2.03 (`C_DreiVariablen`): Erkläre, warum `System.out.println("b");` nicht den gespeicherten Zahlenwert 99 ausgibt.',
    explanation: 'Ergänzende Lösung: Durch die doppelten Anführungszeichen `"b"` handelt es sich um ein String-Literal, nicht um den Bezeichner der Variablen `b`. Für den Wert müsste `System.out.println(b);` stehen.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-02-var',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche zwei Eigenschaften einer Variable werden bei der Deklaration fest und unveränderlich bestimmt?',
    correctAnswer: 'Typ und Bezeichnung (Name)',
    explanation: 'Aus A_Variable.java: Nur der Wert einer Variablen kann sich ändern – Typ und Bezeichnung bleiben konstant.',
    tags: ['Java', 'Variablen'],
  },
  {
    id: 'fc-java-02-defaults',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welchen Standardtyp haben Ganzzahl- und Kommazahl-Literale in Java?',
    correctAnswer: 'Ganze Zahlen: int · Kommazahlen: double',
    explanation: 'Für long braucht ein großes Ganzzahl-Literal das Suffix L, für float das Suffix F.',
    tags: ['Java', 'Datentypen', 'Literale'],
  },
  {
    id: 'fc-java-02-char',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie groß ist der Datentyp `char` in Java und welchen Zahlenbereich deckt er ab?',
    correctAnswer: '2 Byte, nicht signiert, Zahlenbereich 0 bis 65535 (Unicode-Zeichen).',
    explanation: 'Aus B_Datentypen.java: 65536 passt nicht mehr in einen char.',
    tags: ['Java', 'char', 'Unicode'],
  },
  {
    id: 'fc-java-02-widening',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'In welcher Reihenfolge funktioniert die automatische Typkonvertierung bei int, long und double?',
    correctAnswer: 'int → long → double',
    explanation: 'Aus C_TypKonvertierung.java: int passt in long, long passt in double; die Gegenrichtung lehnt der Compiler ab.',
    tags: ['Java', 'Typkonvertierung'],
  },
]

export const java02VariablenDatentypenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '2. Variablen, Datentypen & Typkonvertierung',
  shortIntro: 'Deklaration, Initialisierung, primitive Typen vs. String, Literale, automatische Typkonvertierung und Schreibtischtests (b02/a_typ).',
  order: 2,
  content,
  exercises,
  flashcards,
}
