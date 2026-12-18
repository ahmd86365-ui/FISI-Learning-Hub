import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'objekte-strings-rueckgabewerte'
const lessonId = 'topic-java-05-objekte-rueckgabewerte'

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
    'Methoden aufrufen, die einen `String` als Rückgabewert liefern (`KaffeeAutomat`).',
    'Methoden aufrufen, die ein **anderes Objekt** als Rückgabewert liefern, dieses Objekt speichern und direkt weiterbenutzen (`ZigarettenAutomat` → `Zigaretten`).',
    'Das Zusammenspiel mehrerer Objekte aus Praxisaufgaben (`A3.09` Autoverleih, `A3.14` Kühlschrank & Milch) sauber in Java umsetzen.',
    'Zentrale Methoden der Standardklasse `String` anhand der offiziellen Javadoc (`A3.10`–`A3.12`) sicher beschreiben.'
  ),

  h('1. String als Rückgabewert (f_String_als_rueckgabewert)'),
  p('Nicht nur Zahlen (`int`, `double`) können als Rückgabewert geliefert werden, sondern auch Zeichenketten (`String`). Da `String` ein Referenztyp ist, verhält er sich syntaktisch genauso:'),
  code(
`// b03_objekt/f_String_als_rueckgabewert/KaffeeTrinken.java
KaffeeAutomat automat = new KaffeeAutomat();
String getraenk;

getraenk = automat.gibGetraenkNr(3);
System.out.println("Ich trinke " + getraenk);

getraenk = automat.gibGetraenkNr(4);
System.out.println("Ich trinke " + getraenk);`,
    'java'
  ),

  h('2. Ein Objekt als Rückgabewert (g_objekt_als_rueckgabewert)'),
  p('Ein besonders wichtiges Prinzip der Objektorientierung: Eine Methode kann als Rückgabewert ein **komplettes Objekt einer anderen Klasse** zurückliefern! Im Beispiel `Kiosk.java` liefert der `ZigarettenAutomat` beim Aufruf von `gibZigaretten(...)` ein fertiges `Zigaretten`-Objekt, an dem das Programm anschließend eigene Methoden (`getMarke()`, `getMgNikotin()`, `getMgTeer()`) aufruft:'),
  code(
`// b03_objekt/g_objekt_als_rueckgabewert/Kiosk.java
ZigarettenAutomat automat = new ZigarettenAutomat();
Zigaretten packung1;
Zigaretten packung2;

// Die Operation gibZigaretten() liefert ein Objekt vom Typ Zigaretten zurück:
packung1 = automat.gibZigaretten("Davidoff Classic");

// Das zurückgelieferte Objekt wird anschließend weiter benutzt:
System.out.println(packung1.getMarke());
System.out.println(packung1.getMgNikotin() + " mg Nikotin");
System.out.println(packung1.getMgTeer()    + " mg Teer");

packung2 = automat.gibZigaretten("Lord Extra");
System.out.println(packung2.getMarke());`,
    'java'
  ),
  note('Beachte den Zusammenhang mit dem Fach UML: Genau diese Klasse `Zigaretten` mit den drei `get`-Methoden begegnet dir im Fach **UML** bei Aufgabe `A3.06_Klassendiagramm_Zigaretten` wieder!'),

  h('3. Die Standardklasse `String` in der Javadoc (A3.10 – A3.12)'),
  p('Strings in Java sind **unveränderlich (immutable)**: Einmal erzeugt, ändert sich ihr Zeicheninhalt nicht mehr – Methoden wie `toUpperCase()` oder `substring()` liefern stets ein neues `String`-Objekt zurück.'),
  table(['Methode aus A3.11', 'Rückgabetyp', 'Wirkung'], [
    ['charAt(int index)', 'char', 'Liefert das Zeichen an der 0-basierten Position `index`'],
    ['indexOf(String str)', 'int', 'Liefert die erste Startposition von `str` (oder `-1`, falls nicht gefunden)'],
    ['length()', 'int', 'Liefert die Anzahl der Zeichen im String'],
    ['substring(int beginIndex, int endIndex)', 'String', 'Schneidet den Teilstring ab `beginIndex` bis VOR `endIndex` aus'],
    ['toUpperCase()', 'String', 'Liefert eine Kopie des Strings in Großbuchstaben'],
    ['trim()', 'String', 'Entfernt führende und nachfolgende Leerzeichen'],
    ['replaceAll(String regex, String replacement)', 'String', 'Ersetzt alle Treffer des regulären Ausdrucks `regex`'],
  ]),

  h('4. Praxisaufgaben: Autoverleih (A3.09) & Kühlschrank/Milch (A3.14)'),
  list(
    '**A3.09 (`Autoverleih` & `Auto`):** Erzeuge ein `Autoverleih`-Objekt, hole ein `Auto`-Objekt, fahre nacheinander 100 km, 700 km und 200 km, gib jeweils Kilometerstand & Summe aus und lass am Ende vom Autoverleih die Gebühr berechnen.',
    '**A3.14 (`Kuehlschrank` & `Milch`):** Erzeuge ein `Kuehlschrank`-Objekt, entnimm ein `Milch`-Objekt, zeige Haltbarkeitsdatum, Fettgehalt und Inhaltsmenge an, trinke 0,3 l und anschließend 0,8 l Milch.'
  ),
  tip('Prüfungs-Hinweis: Wenn ein Objekt (`Autoverleih`) ein anderes Objekt (`Auto`) zurückgibt, brauchst du für das zweite Objekt **kein eigenes `new Auto()`** – du speicherst einfach den Rückgabewert in einer Variablen `Auto meinAuto = verleih.gibAuto();`.'),

  h('Downloads & Originalquellen'),
  list(
    '[Übung A3.09: Autoverleih (PDF)](/resources/java/uebung/u03_objekt/A3.09_Autoverleih.pdf)',
    '[Übung A3.10–A3.12: String-Zusatzaufgaben (PDF)](/resources/java/uebung/u03_objekt/A3.10_bis_A3.12_String_Zusatzaufgaben.pdf)',
    '[Übung A3.14: Kühlschrank & Milch (PDF)](/resources/java/uebung/u03_objekt/A3.14_Milch.pdf)',
    '[Javadoc: ZigarettenAutomat.html](/resources/java/beispiel/b03_objekt/g_objekt_als_rueckgabewert/docs/ZigarettenAutomat.html)',
    '[Javadoc: Zigaretten.html](/resources/java/beispiel/b03_objekt/g_objekt_als_rueckgabewert/docs/Zigaretten.html)',
    '[Javadoc: Autoverleih.html](/resources/java/uebung/u03_objekt/auf3.09/doc/Autoverleih.html)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-05-objret',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Warum steht in `Kiosk.java` kein `new Zigaretten()`, obwohl `packung1` ein Objekt vom Typ `Zigaretten` ist?',
    options: [
      { id: 'a', text: 'Weil `automat.gibZigaretten(...)` das Zigaretten-Objekt erzeugt und als Rückgabewert liefert.' },
      { id: 'b', text: 'Weil Zigaretten ein primitiver Datentyp wie int ist.' },
      { id: 'c', text: 'Weil man in Java pro Programm nur ein einziges Objekt mit new erzeugen darf.' },
    ],
    correctAnswer: 'a',
    explanation: 'Der ZigarettenAutomat liefert das fertige Zigaretten-Objekt als Rückgabewert; `packung1` übernimmt dessen Referenz.',
  },
  {
    id: 'ex-java-05-immutable',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Was bedeutet die Aussage aus der String-Dokumentation (A3.10): „Strings are constant; their values cannot be changed after they are created“?',
    options: [
      { id: 'a', text: 'String-Objekte sind unveränderlich (immutable); Methoden wie substring() oder toUpperCase() erzeugen ein neues String-Objekt.' },
      { id: 'b', text: 'Man kann einer String-Variable niemals einen neuen String zuweisen.' },
      { id: 'c', text: 'Strings dürfen nur aus Großbuchstaben bestehen.' },
    ],
    correctAnswer: 'a',
    explanation: 'Das String-Objekt selbst bleibt unverändert; die Variable kann aber auf ein neu zurückgeliefertes String-Objekt verweisen.',
  },
  {
    id: 'ex-java-05-length',
    topicSlug: slug,
    type: 'calculation',
    difficulty: 'easy',
    question: 'Welchen `int`-Wert liefert `"Java".length()` zurück?',
    correctAnswer: '4',
    explanation: '`"Java"` besteht aus 4 Zeichen (`J`, `a`, `v`, `a`).',
  },
  {
    id: 'ex-java-05-milch',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A3.14: Skizziere in 3–4 Zeilen Java-Code, wie man ein `Kuehlschrank`-Objekt erzeugt, ein `Milch`-Objekt entnimmt und dessen Inhaltsmenge ausgibt.',
    explanation: 'Ergänzende Lösung: `Kuehlschrank ks = new Kuehlschrank(); Milch m = ks.gibMilch(); System.out.println(m.getInhaltsmenge());` (konkrete Methodennamen laut jeweiliger Javadoc).',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-05-objret',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Kann eine Java-Methode ein anderes Objekt als Rückgabewert liefern? Nenne das Kursbeispiel.',
    correctAnswer: 'Ja – z. B. `packung1 = automat.gibZigaretten("Davidoff Classic");` liefert ein `Zigaretten`-Objekt.',
    explanation: 'Das gelieferte Objekt wird in einer typkompatiblen Referenzvariablen gespeichert und per Punktnotation genutzt.',
    tags: ['Java', 'Objekte', 'Rückgabewert'],
  },
  {
    id: 'fc-java-05-trim',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was bewirkt die String-Methode `trim()` aus Aufgabe A3.11?',
    correctAnswer: 'Sie entfernt führende und nachfolgende Leerzeichen am Anfang und Ende des Strings.',
    explanation: 'Leerzeichen in der Mitte des Strings bleiben unverändert erhalten.',
    tags: ['Java', 'String'],
  },
  {
    id: 'fc-java-05-upper',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welchen Rückgabetyp hat `toUpperCase()` und verändert die Methode den ursprünglichen String direkt?',
    correctAnswer: 'Rückgabetyp String; sie verändert den ursprünglichen String nicht, sondern liefert eine neue Kopie in Großbuchstaben.',
    explanation: 'Strings sind in Java unveränderlich (immutable).',
    tags: ['Java', 'String', 'Immutable'],
  },
]

export const java05ObjekteRueckgabewerteTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '5. Strings & Objekte als Rückgabewerte & Javadoc',
  shortIntro: 'String- und Objektrückgaben (KaffeeAutomat, Kiosk, Autoverleih, Kühlschrank) und Methoden der Klasse String (b03 f–g / u03).',
  order: 5,
  content,
  exercises,
  flashcards,
}
