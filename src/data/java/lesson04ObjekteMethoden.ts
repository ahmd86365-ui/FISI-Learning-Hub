import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'objekte-punktnotation-parameter'
const lessonId = 'topic-java-04-objekte-methoden'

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
    'Referenzvariablen deklarieren und mit `new` Objekte auf dem **Heap** (Arbeitsspeicher) erzeugen.',
    'Operationen (Methoden) an Objekten über die **Punktnotation** (`objekt.operation()`) aufrufen.',
    'Methoden ohne Parameter, mit einem oder mehreren **Aktualparametern** sowie mit **Rückgabewert** sicher kombinieren.',
    'Die mitgelieferten **Javadoc**-Dateien (`Uhr.html`, `Wecker.html`, `Konstanten.html`, `Taschenrechner.html`, `Bank.html`, `Sparkasse.html`) richtig auswerten.'
  ),

  h('1. Objekt erzeugen & Operation benutzen (a_operation_benutzen)'),
  p('Wenn eine fertige Klasse (z. B. `Uhr`) im selben Ordner bereitsteht, können wir daraus ein konkretes Objekt erzeugen und seine Fähigkeiten nutzen. Das Objekt liegt im Arbeitsspeicher auf dem **Heap** (Haufen); die Variable speichert die Referenz auf dieses Objekt.'),
  illustration(
    'java-object-method-call',
    'Vom Deklarieren der Referenzvariable über new auf dem Heap bis zum Methodenaufruf mit Rückgabewert.'
  ),
  code(
`// b03_objekt/a_operation_benutzen/Hauptprogramm.java
Uhr uhr1;                // 1. Referenzvariable vom Typ Uhr deklarieren
uhr1 = new Uhr();        // 2. Uhr-Objekt auf dem Heap erzeugen und zuweisen
uhr1.zeigeUhrzeit();     // 3. Operation mit Punktnotation aufrufen`,
    'java'
  ),

  h('2. Parameter übergeben: Literal oder Variable (b_parameter)'),
  p('Manche Methoden benötigen Eingabewerte, um ihren Ablauf zu steuern. Der Wert in den runden Klammern beim Aufruf heißt **Aktualparameter** – es kann sowohl ein direktes Literal als auch eine Variable sein:'),
  code(
`// b03_objekt/b_parameter/Hauptprogramm.java
Wecker wecker1 = new Wecker();
wecker1.zeigeUhrzeit();          // Kein Parameter
wecker1.gibSignalNach(6);        // Literal 6 als Aktualparameter

int sekunden = 7;
wecker1.gibSignalNach(sekunden); // Variable als Aktualparameter`,
    'java'
  ),

  h('3. Rückgabewerte entgegennehmen (c_rueckgabewert & d_parameter_und_rueckgabewert)'),
  p('Liefert eine Methode laut Javadoc einen **Rückgabewert** (z. B. `double` oder `int`), muss dieser Wert **links von der Punktnotation** einer typkompatiblen Variablen zugewiesen werden, wenn das Programm damit weiterrechnen soll:'),
  code(
`// c_rueckgabewert/Geometrie.java
Konstanten konstanten = new Konstanten();
double pi = konstanten.kreiszahl();

// d_parameter_und_rueckgabewert/beispiel1/Benutzerklasse.java
Taschenrechner meinRechner = new Taschenrechner();
int q1 = meinRechner.quadriere(5);     // Parameter rein, Rückgabewert raus

// d_parameter_und_rueckgabewert/beispiel2/GeldWechsel.java
Bank deutscheBank = new Bank();
double dollarbetrag = deutscheBank.wechselInDollar(100);
System.out.println(dollarbetrag + " $");`,
    'java'
  ),

  h('4. Mehrere Parameter in fester Reihenfolge (e_mehrere_parameter)'),
  p('Erwartet eine Methode mehrere Parameter, werden die Aktualparameter durch **Komma getrennt** in exakt der Reihenfolge und mit den Typen übergeben, die in der Javadoc stehen:'),
  code(
`// e_mehrere_parameter/KapitalAnlegen.java
Sparkasse sparkasse = new Sparkasse();
int    anfangsKapital = 1000;
double zinssatz       = 4;
int    jahre          = 10;

double endKapital = sparkasse.berechneEndKapital(anfangsKapital, zinssatz, jahre);
System.out.println("Endkapital: " + endKapital);`,
    'java'
  ),

  h('5. Übersicht der Übungsaufgaben (u03_objekt: A3.01 – A3.08, A3.13)'),
  table(['Aufgabe', 'Klassen / Javadoc', 'Trainiertes Konzept'], [
    ['A3.01 – A3.03', 'Fahrzeug, Farbe (`Farbe.blau`)', 'Ein oder drei Objekte gleichzeitig steuern, Punktnotation'],
    ['A3.04 – A3.05', 'Uhr (`FeierabendRechner`)', 'Rückgabewerte auslesen und Dauer bis 16:45 Uhr rein rechnerisch ermitteln'],
    ['A3.06', 'BMIRechner (`GesundheitsCheck`)', 'Parameter übergeben, BMI und Gewichtskategorie als Rückgabewert erhalten'],
    ['A3.07 – A3.08', 'Mars, Jupiter, Pluto, NaturKonstanten', 'Lichtlaufzeit in Sekunden sowie Umrechnung in Stunden & Minuten (mit `/` und `%`)'],
    ['A3.13', 'VDSL1, VDSL2 (`Datenuebertragung`)', 'Upload-Dauer von 40 GB mit Rückgabewerten beider Objekte vergleichen'],
  ]),
  tip('In der Praxis gilt: Zuerst in die Javadoc (`docs/*.html`) schauen! Dort stehen Methodenname, erforderliche Parametertypen und der Rückgabetyp (`void` bedeutet: kein Rückgabewert).'),
  note('Zu den Beispielen aus `b03_objekt` liegen auch die originalen HTML-Javadoc-Dateien direkt im Ressourcenordner bereit.'),

  h('Downloads & Originalquellen'),
  list(
    '[Übung A3.01: Autofahren (PDF)](/resources/java/uebung/u03_objekt/A3.01_Autofahren.pdf)',
    '[Übung A3.02 / A3.03: Mehrere Autos fahren (PDF)](/resources/java/uebung/u03_objekt/A3.02_A3.03_Mehrere_Autos_fahren.pdf)',
    '[Übung A3.04: FeierabendRechner mit Uhr (PDF)](/resources/java/uebung/u03_objekt/A3.04_Uhr.pdf)',
    '[Übung A3.06: BMIRechner (PDF)](/resources/java/uebung/u03_objekt/A3.06_BMI.pdf)',
    '[Übung A3.07: Planeten / Lichtlaufzeit (PDF)](/resources/java/uebung/u03_objekt/A3.07_Planeten.pdf)',
    '[Übung A3.13: VDSL1 vs. VDSL2 (PDF)](/resources/java/uebung/u03_objekt/A3.13_VDSL.pdf)',
    '[Javadoc: Sparkasse.html](/resources/java/beispiel/b03_objekt/e_mehrere_parameter/docs/Sparkasse.html)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-04-new',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wo im Arbeitsspeicher wird ein mit `new Uhr()` erzeugtes Objekt abgelegt?',
    options: [
      { id: 'a', text: 'Auf dem Heap (Haufen)' },
      { id: 'b', text: 'In der .java-Quellcodedatei' },
      { id: 'c', text: 'Im Kommentarblock' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus a_operation_benutzen/Hauptprogramm.java: Das mit `new` erzeugte Objekt befindet sich auf dem Heap im Arbeitsspeicher.',
  },
  {
    id: 'ex-java-04-param',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wie bezeichnet man den Wert `6` im Aufruf `wecker1.gibSignalNach(6);`?',
    options: [
      { id: 'a', text: 'Rückgabewert' },
      { id: 'b', text: 'Aktualparameter' },
      { id: 'c', text: 'Referenztyp' },
    ],
    correctAnswer: 'b',
    explanation: 'Der Wert in den runden Klammern beim Methodenaufruf heißt Aktualparameter.',
  },
  {
    id: 'ex-java-04-return',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Was muss getan werden, wenn `konstanten.kreiszahl()` einen `double`-Rückgabewert liefert und dieser weiterverwendet werden soll?',
    options: [
      { id: 'a', text: 'Er wird links von der Punktnotation einer passenden double-Variable zugewiesen (`double pi = konstanten.kreiszahl();`).' },
      { id: 'b', text: 'Er wird als Kommentar über die Methode geschrieben.' },
      { id: 'c', text: 'Er muss erneut mit `new` erzeugt werden.' },
    ],
    correctAnswer: 'a',
    explanation: 'Rückgabewerte werden per Zuweisung (`=`) links vom Aufruf von einer typkompatiblen Variablen entgegengenommen.',
  },
  {
    id: 'ex-java-04-sparkasse',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'Schreibe den vollständigen Java-Aufruf, um mit einem `Sparkasse`-Objekt `sp` das Endkapital für 1000 Euro, 4 % Zinsen und 10 Jahre zu berechnen und in `double ergebnis` zu speichern.',
    explanation: 'Ergänzende Lösung: `Sparkasse sp = new Sparkasse(); double ergebnis = sp.berechneEndKapital(1000, 4, 10);`',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-04-dot',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie lautet die allgemeine Syntax der Punktnotation für einen Methodenaufruf mit Parameter?',
    correctAnswer: 'objekt.operation(aktualparameter);',
    explanation: 'Optional mit Zuweisung des Rückgabewerts links: `ergebnis = objekt.operation(aktualparameter);`.',
    tags: ['Java', 'Objekte', 'Punktnotation'],
  },
  {
    id: 'fc-java-04-steps',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welche drei Schritte stecken in der Zeile `Konstanten k = new Konstanten();`?',
    correctAnswer: '1. Variable k deklarieren, 2. Objekt mit new auf dem Heap erzeugen, 3. Referenz per = zuweisen.',
    explanation: 'Aus Geometrie.java: Deklaration, Objekterzeugung und Zuweisung können in einer Zeile kombiniert werden.',
    tags: ['Java', 'Objekte', 'new'],
  },
  {
    id: 'fc-java-04-javadoc',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Woher erfährt ein Programmierer, welche Methoden, Parameter und Rückgabetypen eine fertige Klasse bietet?',
    correctAnswer: 'Aus der zugehörigen Javadoc-Dokumentation (HTML-Datei).',
    explanation: 'Ohne Quellcode liefert die Javadoc alle Schnittstelleninformationen einer Klasse.',
    tags: ['Java', 'Javadoc'],
  },
]

export const java04ObjekteMethodenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'java',
  title: '4. Objekte erzeugen, Punktnotation, Parameter & Rückgabewerte',
  shortIntro: 'Referenzvariablen, Heap, new, Punktnotation, Aktualparameter, Rückgabewerte und Javadoc-Nutzung (b03 a–e / u03).',
  order: 4,
  content,
  exercises,
  flashcards,
}
