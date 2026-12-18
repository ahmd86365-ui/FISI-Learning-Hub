import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'ein-ausgabe-printf-konvertierung'
const lessonId = 'topic-java-06-ein-ausgabe-printf'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const code = (val: string, language = 'java'): ContentBlock => ({ type: 'code', language, code: val })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const insight = (title: string, text: string): ContentBlock => ({ type: 'insight', title, text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Zahlen und Tabellen sauber mit `System.out.printf()` formatieren (`%5.2f`, `%1d`, `%%`).',
    'Benutzereingaben über `InputStreamReader(System.in)` und `BufferedReader.readLine()` einlesen (`import java.io.*;`, `throws Exception`).',
    'Eingelesene Strings mit den statischen Methoden `Integer.parseInt()` und `Double.parseDouble()` in Zahlen umwandeln und Zahlen mit `String.valueOf()` zurück in Strings konvertieren.',
    'Die kaufmännische Rundungsproblematik bei Verkaufskalkulationen (`A4.01`, `A4.04`, `A4.07`) verstehen und lösen.'
  ),

  h('1. Formatierte Ausgabe mit `System.out.printf()` (SchoeneAusgabe.java)'),
  p('Unformatierte `println`-Ausgaben liefern bei Geldbeträgen oft zu viele oder zu wenige Nachkommastellen. Mit `System.out.printf()` übergeben wir zuerst einen **Format-String** mit Platzhaltern und danach durch Komma getrennt die Werte:'),
  code(
`// b04_ein_ausgabe/a_formatierte_ausgabe/SchoeneAusgabe.java
System.out.println(2.345 + " Euro, Rabatt: " + 5 + "%");
System.out.printf("%5.2f Euro, Rabatt: %1d%%", 2.345, 5);
// Ausgabe: " 2,35 Euro, Rabatt: 5%"`,
    'java'
  ),
  table(['Formatangabe', 'Bedeutung laut SchoeneAusgabe.java'], [
    ['%', 'Leitet eine Formatangabe ein'],
    ['%5.2f', 'Fließkommazahl (`f`) mit 5 Zeichen Gesamtbreite (inkl. Komma) und 2 Nachkommastellen'],
    ['%1d', 'Ganze Dezimalzahl (`d`) mit mindestens 1 Zeichen Gesamtbreite'],
    ['%%', 'Ausgabe eines wörtlichen Prozentzeichens `%`'],
    ['%n', 'Plattformunabhängiger Zeilenumbruch (ergänzend zu `\\n`)'],
  ]),

  h('2. Text von der Tastatur einlesen: `BufferedReader` & `readLine()` (ZeilenLeser.java)'),
  p('Für Konsoleneingaben bindet der Kurs das Paket `java.io.*` ein und deklariert `throws Exception` am `main`-Kopf (mögliche I/O-Fehler werden nicht abgefangen, sondern ausgeworfen):'),
  code(
`// b04_ein_ausgabe/b_readline/ZeilenLeser.java
import java.io.*;

public class ZeilenLeser
{
   public static void main(String[] args) throws Exception
   {
      InputStreamReader eingabeLeser = new InputStreamReader(System.in);
      BufferedReader    pufferLeser  = new BufferedReader(eingabeLeser);

      System.out.println("Bitte einen Text eingeben:");
      String text = pufferLeser.readLine(); // Liefert immer einen String!

      System.out.println("Eingegeben wurde soeben: " + text);
   }
}`,
    'java'
  ),

  h('3. String ↔ Zahl umwandeln (c_string_zahl_umwandlung)'),
  p('Weil `readLine()` **immer einen `String`** liefert, muss der Text vor dem Rechnen in eine Zahl umgewandelt werden. Die Methoden `parseInt()` und `parseDouble()` sind `static` – sie werden direkt am **Klassennamen** aufgerufen (ohne `new`!):'),
  code(
`// A_StringZuInteger.java, B_StringZuDouble.java, C_ZahlenLeser.java, D_ZahlZuString.java
int    zahl1 = Integer.parseInt("42");        // String -> int (static!)
double zahl2 = Double.parseDouble("7.5");     // String -> double (Dezimalpunkt!)
String text  = String.valueOf(42);            // int -> String ("42")`,
    'java'
  ),
  note('Hinweis zur Originaldatei `A_StringZuInteger.java`: Im Archiv enthält die Mitschrift zwei Tippfehler (`Integr.parseInt` / `Intger.parseInt`). Korrekt heißt die Klasse in Java stets `Integer` (`Integer.parseInt("42")`).'),

  h('4. Praxisaufgaben: Verkaufskalkulation & Währungsumrechnung (A4.01 – A4.05, A4.07)'),
  list(
    '**A4.01 & A4.03 (`Kalkulation` / `KalkulationDialog`):** Verkaufskalkulation mit `printf`-Ausrichtung; in `A4.03` werden Selbstkostenpreis (`double`) und Prozentsätze (`int`) im Dialog eingelesen.',
    '**A4.02 & A4.05 (`Pfund3` / `Pfund4`):** Euro-in-Pfund-Umrechnung im Dialog, in `A4.05` zusätzlich mit prozentualer Wechselgebühr und 2 Nachkommastellen.',
    '**A4.04 & A4.07 (`Kalkulation2` / `Kalkulation3`):** Warenhandelskalkulation – warum entsteht scheinbar ein 1-Cent-Rundungsfehler? Weil `double` intern exakt mit vielen Nachkommastellen rechnet, `printf("%.2f")` aber nur gerundet anzeigt.'
  ),
  insight(
    'Ergänzende Lösungsidee zu A4.07 (Buchhalterisch kaufmännisch runden)',
    'Damit jede Zwischensumme exakt auf volle Cent gerundet weiterverwendet wird, rundet man nach jedem Prozentschritt mit `Math.round(betrag * 100.0) / 100.0` (so entsteht kein scheinbarer 1-Cent-Versatz mehr zwischen Anzeige und Summe).'
  ),
  tip('Prüfungs-Klassiker: `Double.parseDouble("7,5")` mit deutschem Komma wirft eine `NumberFormatException` – Java erwartet den englischen **Dezimalpunkt** `"7.5"`.'),

  h('Downloads & Originalquellen'),
  list(
    '[Übung A4.01: Verkaufskalkulation (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.01_Verkaufskalkulation.pdf)',
    '[Übung A4.02: Währungsumrechnung im Dialog (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.02_Waehrungs_Umrechnung.pdf)',
    '[Übung A4.03: Verkaufskalkulation im Dialog (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.03_Verkaufskalkulation_Dialog.pdf)',
    '[Übung A4.04: Warenhandelskalkulation (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.04_Kalkulation2.pdf)',
    '[Übung A4.05: Währungsumrechnung mit Gebühr formatiert (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.05_Waehrungs_Umrechnung_mit_Gebuehr_formatiert.pdf)',
    '[Übung A4.07: Buchhalterische Präzisierung (PDF)](/resources/java/uebung/u04_ein_ausgabe/A4.07_Kalkulation3_Zusatzaufgabe.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-06-printf',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Was bedeutet der Platzhalter `%8.2f` in `System.out.printf()`?',
    options: [
      { id: 'a', text: 'Fließkommazahl mit mindestens 8 Zeichen Gesamtbreite und 2 Nachkommastellen' },
      { id: 'b', text: '8 Vorkommastellen und 2 Nachkommastellen' },
      { id: 'c', text: 'Ganze Zahl mit 82 Stellen' },
    ],
    correctAnswer: 'a',
    explanation: 'Die Zahl vor dem Punkt gibt die Gesamtbreite (inkl. Dezimalzeichen und Nachkommastellen) an, die Zahl nach dem Punkt die Nachkommastellen.',
  },
  {
    id: 'ex-java-06-readline',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welchen Datentyp liefert `pufferLeser.readLine()` immer zurück?',
    options: [
      { id: 'a', text: 'int' },
      { id: 'b', text: 'double' },
      { id: 'c', text: 'String' },
    ],
    correctAnswer: 'c',
    explanation: '`readLine()` liest eine Textzeile von der Konsole ein und liefert immer einen `String`, der ggf. geparst werden muss.',
  },
  {
    id: 'ex-java-06-static',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Warum ruft man `Integer.parseInt("42")` direkt am Klassennamen `Integer` auf (ohne `new Integer()`)?',
    options: [
      { id: 'a', text: 'Weil die Operation `parseInt` als `static` deklariert ist.' },
      { id: 'b', text: 'Weil es in Java keine Objekte gibt.' },
      { id: 'c', text: 'Weil `42` ein Kommentar ist.' },
    ],
    correctAnswer: 'a',
    explanation: 'Statische Methoden (`static`) gehören zur Klasse selbst und werden über `Klassenname.methode()` aufgerufen.',
  },
  {
    id: 'ex-java-06-parse',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A4.07: Erkläre, warum in `Kalkulation2` beim Addieren zweier auf 2 Nachkommastellen formatierter Beträge scheinbar 1 Cent Abweichung auftreten kann, und wie man dies behebt.',
    explanation: 'Ergänzende Lösung: `double` rechnet intern mit allen Nachkommastellen, während `printf("%.2f")` nur für die Anzeige rundet. Lösung: Jeden berechneten Zwischenwert kaufmännisch auf Cent runden (`Math.round(wert * 100.0) / 100.0`).',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-06-percent',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie gibt man in `System.out.printf()` ein echtes Prozentzeichen `%` aus?',
    correctAnswer: 'Durch Verdopplung: `%%`',
    explanation: 'Ein einzelnes `%` leitet eine Formatangabe ein; `%%` druckt das Zeichen `%`.',
    tags: ['Java', 'printf'],
  },
  {
    id: 'fc-java-06-parse',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Mit welchen beiden statischen Methoden wandelt man einen String in `int` bzw. `double` um?',
    correctAnswer: 'Integer.parseInt(str) und Double.parseDouble(str)',
    explanation: 'Für die umgekehrte Richtung (Zahl → String) nutzt man `String.valueOf(zahl)`.',
    tags: ['Java', 'Parsing', 'static'],
  },
  {
    id: 'fc-java-06-io',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welches Paket muss für `InputStreamReader` und `BufferedReader` importiert werden?',
    correctAnswer: 'import java.io.*;',
    explanation: 'Aus ZeilenLeser.java: Das `*` importiert alle Klassen des Pakets `java.io`.',
    tags: ['Java', 'Ein-Ausgabe', 'java.io'],
  },
]

export const java06EinAusgabeFormatierungTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '6. Formatierte Ausgabe (printf), Eingabe & Zahlenumwandlung',
  shortIntro: 'System.out.printf, BufferedReader.readLine, Integer.parseInt, Double.parseDouble, String.valueOf und Kalkulationen (b04 a–c / u04).',
  order: 6,
  content,
  exercises,
  flashcards,
}
