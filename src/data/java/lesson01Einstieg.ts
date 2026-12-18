import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'einstieg-syntax-ausgabe'
const lessonId = 'topic-java-01-einstieg-syntax-ausgabe'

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
    'Das Grundgerüst einer Java-Klasse (`class`) und eines ausführbaren Programms (`public static void main(String[] args)`) sicher aufbauen.',
    'Alle drei Kommentararten in Java (`//`, `/* ... */`, `/** ... */` für Javadoc) unterscheiden.',
    'Texte mit `System.out.println()` ausgeben sowie Escape-Sequenzen (`\\"`, `\\\\`, `\\t`, `\\n`) und Unicode-Escapes (`\\uXXXX`) anwenden.',
    'Typische Syntaxfehler beim Kompilieren systematisch erkennen und anhand von Compiler-Fehlermeldungen beheben (`A1.03` / `A1.04`).'
  ),

  h('1. Von der leeren Klasse zum ausführbaren Programm'),
  p('In Java steht jeder Programmcode innerhalb einer Klasse (`b01_einstieg`). Der Klassenname muss exakt mit dem Dateinamen (ohne `.java`) übereinstimmen – inklusive Groß- und Kleinschreibung (Case-Sensitivity).'),
  code(
`// A_EineKlasse.java – die kleinstmögliche Java-Klasse
class A_EineKlasse
{
}

// C_EinProgramm.java – ausführbares Grundgerüst mit main-Methode
public class C_EinProgramm
{
   // public bedeutet öffentlich
   public static void main(String[] args)
   {
      // Nach einer geöffneten geschweiften Klammer soll der Code
      // um drei Zeichen eingerückt werden.
      // Erst die zugehörige schließende geschweifte Klammer rückt
      // wieder um drei Zeichen nach links.
   }
}`,
    'java'
  ),
  illustration(
    'java-syntax-anatomy',
    'Aufbau eines ausführbaren Java-Programms nach C_EinProgramm.java und D_Hallo.java.'
  ),

  h('2. Kommentare in Java (B_Kommentar.java)'),
  p('Der Java-Compiler ignoriert Kommentare vollständig. Sie dienen ausschließlich der Verständlichkeit für Menschen oder der automatischen Dokumentationserzeugung mit dem Werkzeug `javadoc`:'),
  table(['Kommentarart', 'Syntax', 'Verwendung laut Quelle'], [
    ['Einzeiliger Kommentar', '// Text bis Zeilenende', 'Kurze Hinweise neben oder über einer Codezeile'],
    ['Mehrzeiliger Kommentar', '/* ... */', 'Längere Erklärungen über mehrere Zeilen'],
    ['Dokumentationskommentar', '/** ... */', 'Wird vom Tool javadoc in HTML-Dokumentationsdateien übernommen'],
  ]),

  h('3. Textausgabe, Escape-Sequenzen und Unicode (D_Hallo & E_Textausgabe)'),
  p('Mit `System.out.println("Hello World!");` wird eine Zeichenkette (ein **String**) auf der Konsole ausgegeben und anschließend ein Zeilenumbruch ausgeführt. Soll ein Sonderzeichen innerhalb eines Strings stehen, wird der Backslash `\\` als Steuerzeichen (**Escape Character**) immer mit einem zweiten Zeichen kombiniert:'),
  code(
`public class E_Textausgabe
{
   public static void main(String[] args)
   {
      System.out.println("Dies ist ein String");
      System.out.println("Das \\" ist ein Anfuehrungszeichen");
      System.out.println("Das \\\\ ist ein Backslash");
      System.out.println("Das \\t ist ein Tabulatorsprung");
      System.out.println("Das \\n ist ein Zeilenwechsel");

      // Backslash + u + vierstellige Hex-Zahl = Unicode-Zeichen
      System.out.println("Das \\u0041 ist ein grosses A");
      System.out.println("Das \\u0042 ist ein grosses B");
      System.out.println("Das \\u20AC ist das Euro-Zeichen");
   }
}`,
    'java'
  ),
  note('Hinweis zur Originaldatei `E_Textausgabe.java`: In der Windows-Eingabeaufforderung (Codepage 850) kann `\\u20AC` (€) ohne UTF-8-Konfiguration als `?` erscheinen – deshalb steht im Quelltext des Dozenten humorvoll `"ist ein Fragezeichen"`. Der Unicode-Codepunkt `U+20AC` selbst ist das Euro-Zeichen `€`.'),

  h('4. Praxisübungen aus u01_einstieg (A1.01 – A1.04)'),
  list(
    '**A1.01 (`Gruss.java`):** Schreibe ein Programm, das dich persönlich mit Namen begrüßt.',
    '**A1.02 (`Hochhaus.java`):** Gib ein mehrstöckiges Hotelgebäude als ASCII-Art-Grafik auf der Konsole aus (Achtung: Backslashes `\\` müssen als `\\\\` maskiert werden!).',
    '**A1.03 & A1.04 (`FehlerSuche.java`):** Finde und korrigiere alle fünf Syntaxfehler im vorgegebenen Code und dokumentiere jede Compiler-Fehlermeldung Schritt für Schritt.'
  ),
  code(
`// Fehlerhafter Ausgangscode aus A1.03_A1.04_java_Fehler.pdf (Datei: FehlerSuche.java)
public class Fehlersuche                  // Fehler 1: Gross-/Kleinschreibung (FehlerSuche)
{
   public static void main(string[] args) // Fehler 2: String muss gross geschrieben werden
   {
      System.out.println("Dieses Programm");
      System.out.println(" enthaelt fuenf ); // Fehler 3: schliessendes " fehlt
      System.out.println("Syntaxfehler.");
      System.out.println("Fehler sind ")     // Fehler 4: Semikolon ; fehlt
      System.out.println("unsere Freunde!");
   {                                         // Fehler 5: schliessende Klammer } statt {
}`,
    'java'
  ),
  insight(
    'Ergänzende Lösungshilfe zu A1.03 / A1.04',
    'Die fünf Syntaxfehler lauten: (1) Klassenname `Fehlersuche` passt nicht zum Dateinamen `FehlerSuche.java`, (2) `string` muss `String` heißen, (3) fehlendes schließendes Anführungszeichen `"` in `" enthaelt fuenf "`, (4) fehlendes Semikolon `;` nach `println("Fehler sind ")`, (5) öffnende Klammer `{` statt schließender Klammer `}` am Ende von `main`.'
  ),
  tip('In Java endet jede ausführbare Einzelanweisung mit einem Semikolon `;`, während Klassen- und Methodenköpfe mit geschweiften Klammern `{ ... }` statt eines Semikolons folgen.'),

  h('Downloads & Originalquellen'),
  list(
    '[Übung A1.01: Gruss.java (PDF)](/resources/java/uebung/u01_einstieg/A1.01_java_Hallo.pdf)',
    '[Übung A1.02: Hochhaus ASCII-Art (PDF)](/resources/java/uebung/u01_einstieg/A1.02_java_Haus.pdf)',
    '[Übung A1.03 & A1.04: Syntaxfehler suchen (PDF)](/resources/java/uebung/u01_einstieg/A1.03_A1.04_java_Fehler.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-01-case',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wie muss die Quellcodedatei für eine öffentliche Klasse `public class Gruss` heißen?',
    options: [
      { id: 'a', text: 'gruss.java' },
      { id: 'b', text: 'Gruss.java' },
      { id: 'c', text: 'Gruss.class' },
      { id: 'd', text: 'main.java' },
    ],
    correctAnswer: 'b',
    explanation: 'Java unterscheidet Groß- und Kleinschreibung: Eine public class muss exakt denselben Namen wie ihre .java-Datei tragen.',
  },
  {
    id: 'ex-java-01-escape',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Welche Escape-Sequenz gibt innerhalb eines Java-Strings einen einzelnen Backslash (`\\`) aus?',
    options: [
      { id: 'a', text: '\\n' },
      { id: 'b', text: '\\"' },
      { id: 'c', text: '\\\\' },
      { id: 'd', text: '\\t' },
    ],
    correctAnswer: 'c',
    explanation: 'Da der Backslash selbst das Steuerzeichen einleitet, muss er im String verdoppelt werden (`\\\\`).',
  },
  {
    id: 'ex-java-01-javadoc',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welcher Kommentar wird vom Werkzeug `javadoc` automatisch in HTML-Dokumentationsdateien übernommen?',
    options: [
      { id: 'a', text: '// Einzeiliger Kommentar' },
      { id: 'b', text: '/* Mehrzeiliger Kommentar */' },
      { id: 'c', text: '/** Dokumentationskommentar */' },
    ],
    correctAnswer: 'c',
    explanation: 'Dokumentationskommentare beginnen mit `/**` und enden mit `*/` (siehe B_Kommentar.java).',
  },
  {
    id: 'ex-java-01-fehler',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A1.03/A1.04: Warum meldet der Compiler bei `public static void main(string[] args)` einen Fehler?',
    explanation: 'Ergänzende Lösung: `String` ist ein Klassenname in Java und muss großgeschrieben werden (`String[] args`). `string` kennt der Compiler nicht als Typ.',
  },
  {
    id: 'ex-java-01-haus',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A1.02: Du möchtest in `Hochhaus.java` das Dach `/ \\` mit `System.out.println(...)` ausgeben. Wie muss die Java-Zeile korrekt lauten?',
    explanation: 'Ergänzende Lösung: `System.out.println("/ \\\\");` – der Backslash muss als `\\\\` maskiert werden, da `\\"` sonst als Anführungszeichen interpretiert würde und den String nicht beendet.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-01-main',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie lautet der exakte Methodenkopf des Einstiegspunkts (Hauptprogramm) in Java?',
    correctAnswer: 'public static void main(String[] args)',
    explanation: 'Jedes direkt ausführbare Java-Programm startet in der Methode `public static void main(String[] args)`.',
    tags: ['Java', 'Grundgerüst', 'main'],
  },
  {
    id: 'fc-java-01-escapes',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wofür stehen die Escape-Sequenzen \\n, \\t und \\" in einem Java-String?',
    correctAnswer: '\\n = Zeilenwechsel, \\t = Tabulatorsprung, \\" = Anführungszeichen',
    explanation: 'Aus E_Textausgabe.java: Der Backslash leitet ein Steuerzeichen ein und wird immer mit einem zweiten Zeichen kombiniert.',
    tags: ['Java', 'Escape', 'String'],
  },
  {
    id: 'fc-java-01-unicode',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welches Zeichen erzeugt die Unicode-Angabe \\u0041 in einem Java-String?',
    correctAnswer: 'Das große A',
    explanation: '0x0041 entspricht dezimal 65 – das ist im ASCII-/Unicode-Zeichensatz das große A.',
    tags: ['Java', 'Unicode'],
  },
  {
    id: 'fc-java-01-indent',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche Einrückungsregel gilt nach einer geöffneten geschweiften Klammer `{` im Kurs?',
    correctAnswer: 'Um 3 Zeichen nach rechts einrücken; erst die schließende `}` rückt wieder 3 Zeichen zurück.',
    explanation: 'Aus C_EinProgramm.java: Saubere Einrückung macht Blöcke und Verschachtelungen sofort lesbar.',
    tags: ['Java', 'Stil', 'Blöcke'],
  },
]

export const java01EinstiegTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '1. Einstieg in Java – Klasse, Kommentare & Textausgabe',
  shortIntro: 'Grundgerüst einer Java-Klasse, main-Methode, Kommentare, Escape-Sequenzen und Syntaxfehler-Analyse (b01 / u01).',
  order: 1,
  content,
  exercises,
  flashcards,
}
