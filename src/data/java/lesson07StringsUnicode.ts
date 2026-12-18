import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'strings-unicode-operationen'
const lessonId = 'topic-java-07-strings-unicode'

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
    'Einzelne Zeichen über `charAt(index)` aus einem String auslesen und den 0-basierten Index sicher bestimmen.',
    'Aus der Unicode-/ASCII-Nummer eines Ziffernzeichens durch Subtraktion von `48` den echten Zahlenwert berechnen (`B_ZiffernUnicode`, `C_SkontoLeser`).',
    'Die drei zentralen String-Operationen `indexOf()`, `substring(start, end)` und `replace()` sicher anwenden (`StringOperation.java`).',
    'Zahlen aus Benutzereingaben im Text extrahieren (`A4.06` `Pfund5`: `"Gebuehr xx Euro"`).'
  ),

  h('1. Zeichen auslesen mit `charAt()` & Unicode (A_BuchstabenUnicode & B_ZiffernUnicode)'),
  p('Jedes Zeichen in einem `String` hat eine Positionsnummer (**Index**), die immer bei **0** beginnt. Übergibt man einen Index außerhalb der String-Länge, bricht das Programm mit einer `StringIndexOutOfBoundsException` ab.'),
  code(
`// b04_ein_ausgabe/d_string_auswertung/A_BuchstabenUnicode.java & B_ZiffernUnicode.java
int unicodeBuchstabe = "ABCDE".charAt(2); // Index 0='A', 1='B', 2='C' -> Unicode 67
int unicodeZiffer    = "98765".charAt(2); // Index 2='7' -> Unicode 55

// Die Ziffer '0' hat den Unicode/ASCII-Wert 48 ('1'=49, ..., '7'=55, '9'=57).
// Um aus dem Unicode der Ziffer den echten Zahlenwert zu erhalten, zieht man 48 ab:
int zahlenwert = unicodeZiffer - 48;      // 55 - 48 = 7`,
    'java'
  ),
  note('Im Beispiel `C_SkontoLeser.java` gibt der Anwender `"Skonto x Prozent"` ein (z. B. `"Skonto 3 Prozent"`). An Index `7` steht das Zeichen `\'3\'` (Unicode 51). Durch `eingabe.charAt(7) - 48` erhält das Programm den ganzzahligen Prozentsatz `3`!'),

  h('2. Suchen, Ausschneiden, Ersetzen (StringOperation.java)'),
  p('Die Klasse `String` bietet mächtige Methoden zur Textverarbeitung. Achte besonders auf die Intervallgrenzen bei `substring(start, end)` („von `start` bis **VOR** `end`“) und auf die **Überladung** von `replace()`:'),
  table(['Aufruf aus StringOperation.java', 'Ergebnis', 'Erklärung'], [
    ['"ADAC".indexOf("A")', '0', 'Erstes Vorkommen von `"A"` liegt an Index 0'],
    ['"ADAC".indexOf("AC")', '2', 'Teilstring `"AC"` beginnt an Index 2'],
    ['"ADAC".indexOf("X")', '-1', 'Nicht gefunden → Rückgabewert immer `-1`'],
    ['"ADAC".substring(1, 3)', '"DA"', 'Zeichen ab Index 1 bis VOR Index 3 (also Index 1 und 2)'],
    ['"ACDC".replace("CD", "DA")', '"ADAC"', 'Ersetzt Zeichenkette durch Zeichenkette'],
    ['"aBBa".replace(\'a\', \'A\')', '"ABBA"', 'Überladene Variante: ersetzt `char` durch `char`'],
  ]),

  h('3. Praxisaufgabe A4.06: Gebühr im Eingabetext parsen (Pfund5)'),
  p('In `A4.06_Waehrungs_Umrechnung_mit_Gebuehr_im_Text.pdf` gibt der Sachbearbeiter die Gebühr im Satz `"Gebuehr xx Euro"` ein (z. B. `"Gebuehr 12 Euro"`). Hier kombinierst du `substring(8, 10)` (oder zwei `charAt`-Aufrufe) mit `Integer.parseInt(...)`, um die zweistellige Gebühr als Zahl zu gewinnen und zum Gesamt-Einzahlungsbetrag zu addieren.'),
  tip('Merkhilfe zu `substring(a, b)`: Die Länge des ausgeschnittenen Teilstrings ist immer `b - a`! Bei `"ADAC".substring(1, 3)` sind es `3 - 1 = 2` Zeichen (`"DA"`).'),

  h('Downloads & Originalquellen'),
  list(
    '[Übung A4.06: Währungsumrechnung mit Gebühr im Text (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.06_Waehrungs_Umrechnung_mit_Gebuehr_im_Text.pdf)',
    '[Beispielcode: C_SkontoLeser.java](/resources/java/beispiel/b04_ein_ausgabe/d_string_auswertung/C_SkontoLeser.java)',
    '[Beispielcode: StringOperation.java](/resources/java/beispiel/b04_ein_ausgabe/e_string_operationen/StringOperation.java)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-07-charat',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'easy',
    question: 'Das Zeichen `\'0\'` hat den ASCII-/Unicode-Wert 48. Welchen Zahlenwert liefert `"98765".charAt(2) - 48`?',
    correctAnswer: '7',
    explanation: 'Index 0=\'9\', Index 1=\'8\', Index 2=\'7\' (Unicode 55). 55 - 48 = 7.',
  },
  {
    id: 'ex-java-07-indexof',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welchen Wert liefert `"ADAC".indexOf("X")` zurück?',
    options: [
      { id: 'a', text: '0' },
      { id: 'b', text: '-1' },
      { id: 'c', text: 'false' },
    ],
    correctAnswer: 'b',
    explanation: 'Wenn der gesuchte Teilstring nicht vorkommt, liefert `indexOf()` immer `-1`.',
  },
  {
    id: 'ex-java-07-sub',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Welchen Teilstring liefert `"Gebuehr 15 Euro".substring(8, 10)`?',
    options: [
      { id: 'a', text: '"15"' },
      { id: 'b', text: '"15 "' },
      { id: 'c', text: '" 15"' },
    ],
    correctAnswer: 'a',
    explanation: 'Index 0..6 = "Gebuehr", Index 7 = Leerzeichen, Index 8 = \'1\', Index 9 = \'5\'. `substring(8, 10)` nimmt Index 8 bis VOR 10 -> `"15"`.',
  },
  {
    id: 'ex-java-07-bounds',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'Was passiert zur Laufzeit, wenn man `"ABC".charAt(3)` aufruft, und warum?',
    explanation: 'Ergänzende Lösung: Das Programm bricht mit einer `StringIndexOutOfBoundsException` ab, weil `"ABC"` nur die Indizes 0 (`A`), 1 (`B`) und 2 (`C`) besitzt.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-07-zero',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Mit welcher Index-Nummer beginnt das erste Zeichen eines Java-Strings?',
    correctAnswer: 'Mit Index 0.',
    explanation: 'Das letzte Zeichen eines Strings der Länge n hat daher den Index n - 1.',
    tags: ['Java', 'String', 'Index'],
  },
  {
    id: 'fc-java-07-48',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Warum zieht man in `B_ZiffernUnicode.java` vom Unicode eines Ziffernzeichens genau `48` ab?',
    correctAnswer: 'Weil die Ziffer \'0\' im ASCII-/Unicode-Zeichensatz die Nummer 48 hat (\'1\'=49, ..., \'9\'=57).',
    explanation: 'Dadurch erhält man aus dem Zeichencode direkt den mathematischen Zahlenwert 0 bis 9.',
    tags: ['Java', 'Unicode', 'ASCII'],
  },
  {
    id: 'fc-java-07-substring',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welche Zeichen schneidet `text.substring(1, 3)` aus?',
    correctAnswer: 'Alle Zeichen ab Index 1 bis VOR Index 3 (also Index 1 und Index 2).',
    explanation: 'Der Startindex ist inklusive, der Endindex ist exklusive.',
    tags: ['Java', 'String', 'substring'],
  },
]

export const java07StringsUnicodeTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '7. String-Auswertung, Unicode & String-Operationen',
  shortIntro: '0-basierte Indizes, charAt(), Unicode-Ziffernumrechnung (-48), indexOf(), substring() und replace() (b04 d–e / u04).',
  order: 7,
  content,
  exercises,
  flashcards,
}
