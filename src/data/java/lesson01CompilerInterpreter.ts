import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

export const java01Slug = 'compiler-interpreter'
export const java01LessonId = 'topic-java-01-compiler-interpreter'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const code = (val: string, language = 'text'): ContentBlock => ({ type: 'code', language, code: val })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const insight = (title: string, text: string): ContentBlock => ({ type: 'insight', title, text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele dieser Lektion'),
  p('In dieser Lektion lernst du das fundamentale Fundament jeder Softwareentwicklung kennen: Wie wird aus von Menschen geschriebenem Text ein vom Prozessor ausführbares Programm?'),
  list(
    'Verstehen, warum Computer ausschließlich binäre **Maschinensprache** aus Nullen und Einsen direkt ausführen können.',
    'Das 1:1-Prinzip von **Assembler** im Unterschied zu höheren Programmiersprachen begreifen.',
    'Die Funktionsweise eines **Compilers** (Ahead-of-Time-Übersetzung) verstehen und das 1:n-Prinzip (ein Hochsprachenbefehl = viele Maschinenbefehle) nachvollziehen.',
    'Das Ausführungsmodell eines **Interpreters** verstehen und die Vor- und Nachteile gegenüber einem Compiler abwägen.',
    'Den klassischen vierstufigen Build-Prozess von **C und C++** (Editor ➔ Präprozessor ➔ Compiler ➔ Linker ➔ Prozessor) und dessen Zwischendateien (`.cpp`, `.i`, `.obj`, `.exe`) kennen.',
    'Das revolutionäre zweistufige Ausführungsmodell von **Java** (`javac` ➔ Bytecode `.class` ➔ JVM ➔ CPU) und das Prinzip **„Write Once, Run Anywhere“** meistern.'
  ),

  h('1. Maschinensprache – Die Muttersprache des Prozessors'),
  p('Ein Prozessor (CPU – Central Processing Unit) ist ein hochkomplexes elektronisches Schaltwerk. Er versteht weder deutsche Wörter noch englische Programmierbefehle. Die einzige Sprache, die ein Prozessor direkt ausführen kann, ist die **Maschinensprache (Maschinencode)**.'),
  p('Maschinencode besteht aus reinen Folgen von Nullen und Einsen (Binärcode), die im Speicher liegen. Ein typischer Befehlsblock sieht auf Maschinenebene folgendermaßen aus (wie in der Originalvorlage auf Seite 2 dargestellt):'),
  code(
`00101110 01111011
10101000 01111001
01010001 00110111  <-- Aktuell im Prozessor geladener Befehl
10001000 01101101
01000110 10111110
00101011 00101001
10100100 11001011`,
    'text'
  ),
  p('Der Prozessor liest diese Bitmuster über das Steuerwerk ein, dekodiert sie und schaltet entsprechende Transistoren und Rechenwerke (ALU). Jeder Prozessortyp (z. B. Intel/AMD x86_64, ARM Cortex, Apple Silicon) besitzt seinen eigenen, herstellerspezifischen Maschinenbefehlssatz. Maschinencode ist daher extrem hardwareabhängig.'),
  note('**Merke zur Maschinensprache:** Reine Folge von Bits (0 und 1), die der Prozessor direkt dekodieren und taktgesteuert ausführen kann. Jeder Befehl besteht aus einem Operationscode und Speicheradressen. Maschinencode ist fest an die jeweilige Prozessorarchitektur gebunden und kann nicht ohne Weiteres auf anderen Prozessortypen ausgeführt werden.'),

  h('2. Assembler – Die erste lesbare Abstraktion'),
  p('Da das manuelle Schreiben von Programmen in Nullen und Einsen fehleranfällig und extrem unübersichtlich war, wurde die **Assemblersprache** entwickelt. Statt Bitfolgen tippt der Programmierer kurze, einprägsame Textkürzel (sogenannte **Mnemonics**) wie `MOV` (Move / Daten kopieren), `ADD` (Addieren) oder `INT` (Interrupt / Systemaufruf).'),
  p('Ein typischer Assembler-Quelltext (Originalbeispiel aus der Schulungsvorlage Seite 3):'),
  code(
`MOV AL, [0120]
ADD AL, [0121]
MOV [0122], AL
INT 20
MOV AX, [0123]
ADD AX, [0125]
MOV [0127], AX`,
    'x86asm'
  ),
  tip('Schlüsselerkenntnis für Prüfungen: **Ein Assemblerbefehl = genau ein Maschinenbefehl (1:1-Beziehung)**. Der Assembler ist lediglich ein Übersetzer, der die Textkürzel starr in die entsprechenden Bitmuster umwandelt.'),
  p('Der Ablauf bei Assembler:'),
  list(
    '**Editor:** Der Entwickler schreibt den Assemblercode.',
    '**Assembler-Programm:** Liest den Assemblercode und erzeugt die ausführbare Datei **`Prog.exe`** (Maschinencode).',
    '**Kommandozeile:** Der Benutzer gibt das Kommando `"Prog"` ein.',
    '**Prozessor:** Die CPU lädt `Prog.exe` und führt die Maschinenbefehle unmittelbar aus.'
  ),
  note('**Merke zu Assembler:** Assembler ist eine hardwarenahe Sprache, die Maschinencode durch lesbare Textkürzel (Mnemonics wie MOV, ADD) ersetzt. Das Kernprinzip lautet: **1 Assemblerbefehl entspricht genau 1 Maschinenbefehl (1:1-Zuordnung)**. Der Code bleibt dadurch hardwareabhängig.'),

  h('3. Compiler – Übersetzung höherer Programmiersprachen'),
  p('Mit höheren Programmiersprachen (wie COBOL, Fortran, C, C++ oder Pascal) löste man sich von der starren Prozessorbeschaffenheit. Ein Programmierer kann komplexe Abläufe in menschenähnlichen Anweisungen formulieren.'),
  p('Ein historisches Quellcode-Beispiel in COBOL (`Prog.cob`, Seite 4 der Vorlage):'),
  code(
`...
WORKING-STORAGE SECT
LINKAGE SECTION.
PROCEDURE DIVISION.
DISPLAY "Hallo".
STOP RUN.`,
    'cobol'
  ),
  tip('Schlüsselerkenntnis für Prüfungen: **Ein Programmbefehl = mehrere Maschinenbefehle (1:n-Beziehung)**. Ein einzelner Befehl wie `DISPLAY "Hallo"` erfordert in Wirklichkeit Dutzende Maschinenbefehle für Speicherreservierung, Monitor-Ansteuerung und Ausgabetiming.'),
  p('Die Eigenschaften eines **Compilers (Ahead-of-Time Compiler)**:'),
  list(
    'Der Compiler übersetzt den **gesamten Quellcode vor der Ausführung vollständig** in eine eigenständige Maschinencode-Datei (z. B. `Prog.exe`).',
    'Während der Übersetzung prüft der Compiler die Syntax und optimiert den Code.',
    'Zur Ausführung über das Kommando `"Prog"` wird **weder der Quellcode noch der Compiler** auf dem Zielsystem benötigt.',
    '**Vorteil:** Maximale Ausführungsgeschwindigkeit, da die CPU fertigen Maschinencode ausführt.',
    '**Nachteil:** Der erzeugte Maschinencode ist plattformabhängig (eine unter Windows x86 erzeugte `.exe` läuft nicht auf Linux oder ARM).'
  ),
  note('**Merke zum Compiler:** Ein Compiler übersetzt den gesamten Quellcode einer höheren Programmiersprache vorab (Ahead-of-Time) vollständig in Maschinencode. Das Verhältnis ist **1:n (ein Hochsprachenbefehl erzeugt viele Maschinenbefehle)**. Das fertige Programm benötigt zur Ausführung weder den Quellcode noch den Compiler.'),

  h('4. Interpreter – Zeilenweise Übersetzung zur Laufzeit'),
  p('Einen völlig anderen Weg wählt der **Interpreter**. Statt vorab eine fertige Programmdatei zu erzeugen, bleibt das Programm dauerhaft als Text-Quellcode gespeichert.'),
  p('Klassisches Quellcode-Beispiel in BASIC (`Prog.bas`, Seite 5 der Vorlage):'),
  code(
`10 REM PROG.BAS
20 PRINT "Hallo"
30 GOTO 20
40 REM HARMFUL`,
    'basic'
  ),
  p('Wie der Interpreter arbeitet:'),
  list(
    'Es wird **keine `.exe`-Datei** erzeugt.',
    'Das Programm wird gestartet, indem man den Interpreter aufruft und ihm die Datei übergibt: Kommando **`"BASIC Prog"`** (modern z. B. `python script.py`).',
    'Der Interpreter liest den Quelltext **Befehl für Befehl (zeilenweise)** ein.',
    'Er übersetzt den aktuellen Programmbefehl zur Laufzeit in **einige Maschinenbefehle** und übergibt diese unmittelbar an den Prozessor.',
    'Der Prozessor führt die Befehle sofort aus, danach widmet sich der Interpreter der nächsten Zeile.'
  ),
  note('**Merke zum Interpreter:** Ein Interpreter übersetzt Quellcode nicht vorab, sondern liest ihn während der Programmausführung Anweisung für Anweisung ein und übergibt die Befehle direkt an die CPU. Es entsteht keine separate ausführbare Datei; der Interpreter muss auf dem Zielsystem immer vorhanden sein.'),

  illustration('compiler-interpreter-comparison', 'Direkter visueller Vergleich: Vorabübersetzung durch den Compiler vs. Zeilenweise Live-Ausführung durch den Interpreter.'),

  h('5. C und C++ – Der mehrstufige native Build-Prozess'),
  p('In modernen compilierten Sprachen wie C und C++ ist der Übersetzungsprozess modular in mehrere spezialisierte Teilwerkzeuge unterteilt (Seite 6 der Vorlage). Der Aufruf erfolgt über ein Compiler-Kommando wie z. B. `"bcc32 Prog.cpp"`:'),
  table(
    ['Stufe / Werkzeug', 'Eingabedatei', 'Ausgabedatei', 'Bedeutung & Aufgabe'],
    [
      ['1. Editor', 'Benutzereingabe', 'Prog.cpp (Quellcode)', 'Erstellung des C++-Quellcodes (z. B. mit #include <iostream> und cout << "Hallo!";).'],
      ['2. Präprozessor', 'Prog.cpp + Header (iostream.h)', 'Prog.i (Quellcode)', 'Löst Präprozessor-Direktiven auf (#include bindet Header-Dateien ein, #define ersetzt Konstanten). Das Ergebnis ist reiner C++-Text.'],
      ['3. Compiler', 'Prog.i', 'Prog.obj (Objektcode)', 'Übersetzt die C++-Anweisungen in Maschinencode. Die Datei enthält echten Maschinencode, aber Funktionsaufrufe zu Bibliotheken sind noch offen.'],
      ['4. Linker', 'Prog.obj + Bibliotheken (xxx.lib)', 'Prog.exe (Maschinencode)', 'Bindet externe vorkompilierte Bibliotheken (z. B. die Standard-I/O-Bibliothek für cout) ein, löst Speicheradressen auf und erstellt die fertige .exe-Datei.'],
      ['5. Prozessor', 'Prog.exe (Kommando: "Prog")', 'Ausführung', 'Die CPU lädt die fertige .exe in das RAM und führt die Maschinenbefehle mit nativer Geschwindigkeit aus.']
    ]
  ),
  illustration('c-cpp-pipeline', 'Die C/C++ Build-Pipeline: Editor ➔ Präprozessor (Prog.i) ➔ Compiler (Prog.obj) ➔ Linker (Prog.exe) ➔ Prozessor.'),
  insight(
    'Wichtiges Fachwissen zu .obj und .lib:',
    'Objektdateien (.obj) sind bereits compilierte Maschinencodeschnipsel, aber noch nicht lauffähig, weil Verweise auf externe Standardfunktionen (wie printf oder cout) fehlen. Erst der Linker setzt alle .obj-Dateien deines Projekts und die statischen Bibliotheken (.lib) zu einer lauffähigen .exe zusammen.'
  ),

  h('6. Java – Die Java Virtual Machine & Plattformunabhängigkeit'),
  p('Java kombiniert die Vorteile von Compiler und Interpreter in einer genialen zweistufigen Architektur (Seite 7 der Vorlage). Ziel der Java-Erfinder war es, das Problem der Plattformabhängigkeit klassischer Sprachen wie C/C++ endgültig zu überwinden.'),
  p('Betrachten wir den vollständigen Ablauf aus der Originalvorlage:'),

  h('Stufe 1: Der Java-Compiler (javac)', 3),
  p('Der Entwickler schreibt seinen Quelltext in einer `.java`-Datei. In der Schulungsvorlage ist schematisch ein verkürzter Code abgebildet:'),
  code(
`import java.util.*;
class Prog
{
public static voi
{
System.out.pri
}
}`,
    'java'
  ),
  note('Hinweis zur Vorlage: Der obige Quellcode-Ausschnitt ist in der Originalgrafik aus Platzgründen sichtbar als Fragment dargestellt. Im echten Java-Code lautet die Signatur vollständig `public static void main(String[] args) { System.out.println("Hallo"); }`.'),
  p('Der Übersetzungsschritt erfolgt im Terminal mit dem Befehl:'),
  code('javac Prog.java', 'bash'),
  p('Der Java-Compiler (`javac`) übersetzt den Quelltext **nicht** in Maschinencode für Intel oder ARM, sondern in **Bytecode**. Das Ergebnis ist die Datei **`Prog.class`**.'),

  h('Was ist Bytecode?', 3),
  p('Bytecode ist ein hochoptimierter Maschinencode – aber nicht für einen realen physischen Prozessor, sondern für einen gedachten, idealen Computer: die **Java Virtual Machine (JVM)**. Da Bytecode unabhängig von der darunterliegenden Hardware ist, ist die erzeugte `.class`-Datei auf jedem Betriebssystem weltweit **vollkommen identisch**!'),

  h('Stufe 2: Die Java Virtual Machine (JVM) und die Ausführung', 3),
  p('Zum Starten des Programms ruft man im Terminal die Virtual Machine auf:'),
  code('java Prog', 'bash'),
  list(
    '**Wichtig:** Beim Aufruf von `java Prog` wird die Dateiendung `.class` weggelassen – man übergibt den Klassennamen.',
    'Die **Virtual Machine (JVM)** wird gestartet und lädt `Prog.class`.',
    'Gleichzeitig bindet die JVM die Java-Laufzeitbibliothek ein. In der 2010er-Vorlage wird hierzu die Datei **`rt.jar`** (Runtime JAR) dargestellt, welche bis Java 8 das zentrale Archiv der Standardklassen bildete (in modernem Java ab Version 9 durch modulare Runtime-Images abgelöst).',
    'Die JVM fungiert nun als Dolmetscher: Sie liest den Bytecode, übersetzt ihn zur Laufzeit in **einige Maschinenbefehle** für den konkreten lokalen Prozessor und übergibt sie der echten CPU zur Ausführung.'
  ),

  illustration('java-execution-pipeline', 'Das Java-Modell: Quellcode (.java) ➔ javac Compiler ➔ Bytecode (.class) ➔ JVM + Runtime-Bibliothek ➔ Maschinenbefehle ➔ Prozessor.'),

  h('7. Warum der JVM-Umweg? Das Prinzip „Write Once, Run Anywhere“'),
  p('Warum erzeugt Java nicht direkt eine `.exe`-Datei wie C++?'),
  p('In C++ muss ein Entwickler sein Programm für jede Plattform separat compilieren (eine Windows-Version, eine Linux-Version, eine Mac-Version). Wenn der Zielcomputer ein anderer Prozessor ist, muss der Code oft angepasst und neu gelinkt werden.'),
  table(
    ['Kriterium', 'Klassische Sprachen (C / C++)', 'Java-Plattform'],
    [
      ['Compiler-Ausgabe', 'Nativer Maschinencode (.exe / ELF) für eine spezifische CPU', 'Plattformunabhängiger Bytecode (.class)'],
      ['Portabilität', 'Gering – muss für jedes Betriebssystem neu compiliert werden', 'Maximal – dieselbe .class-Datei läuft überall'],
      ['Voraussetzung am Zielsystem', 'Keine spezielle Laufzeitumgebung nötig', 'Passende JVM (Java Runtime Environment) muss installiert sein'],
      ['Motto / Philosophie', '„Write Once, Compile Everywhere“', '„Write Once, Run Anywhere“ (WORA)']
    ]
  ),
  note('**Merke zur Java Virtual Machine (JVM):** Der Entwickler erzeugt mit `javac` einmalig plattformneutralen Bytecode (`.class`). Die JVM fungiert auf dem Zielsystem als Software-Prozessor und übersetzt diesen Bytecode zur Laufzeit in die Befehle der realen Hardware. Die JVM selbst ist systemspezifisch (Windows, Linux, macOS), ermöglicht der Java-Anwendung jedoch vollständige Plattformunabhängigkeit.'),

  h('Begleitende Schulungsunterlagen & Referenzen', 3),
  p('Die offizielle Vorlage dieses Kapitels steht als PDF zur Vertiefung bereit:'),
  list(
    '[Original-Präsentation: Vom Quellcode zum laufenden Programm (PDF)](/resources/java/01_Compiler_Interpreter_Druckfassung.pdf)'
  )
]

const exercises: Exercise[] = [
  {
    id: 'ex-java-01-ihk-1',
    topicSlug: java01Slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welches Verhältnis besteht zwischen einem Assemblerbefehl und dem daraus resultierenden Maschinenbefehl?',
    options: [
      { id: 'a1', text: 'Ein Assemblerbefehl entspricht genau einem Maschinenbefehl (1:1-Zuordnung).' },
      { id: 'a2', text: 'Ein Assemblerbefehl wird in beliebig viele Maschinenbefehle expandiert (1:n-Zuordnung).' },
      { id: 'a3', text: 'Mehrere Assemblerbefehle werden immer zu einem einzigen Maschinenbefehl komprimiert (n:1-Zuordnung).' },
      { id: 'a4', text: 'Assemblerbefehle werden nie in Maschinencode übersetzt, sondern direkt von der CPU simuliert.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Laut Lehrplan und Originalfolie 3 gilt: Ein Assemblerbefehl = ein Maschinenbefehl (1:1). Assembler ersetzt Maschinencode lediglich durch lesbare Mnemonics wie MOV oder ADD.'
  },
  {
    id: 'ex-java-01-ihk-2',
    topicSlug: java01Slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Was unterscheidet einen klassischen Compiler von einem Interpreter?',
    options: [
      { id: 'a1', text: 'Der Compiler übersetzt den gesamten Quellcode vorab vollständig in eine eigenständige Maschinencodedatei (.exe), während der Interpreter Quellcode zeilenweise zur Laufzeit übersetzt.' },
      { id: 'a2', text: 'Der Compiler kann nur Skripte ausführen, während der Interpreter echte ausführbare Programme erzeugt.' },
      { id: 'a3', text: 'Der Interpreter übersetzt Quellcode immer in Bytecode, der Compiler übersetzt ihn in Assembler.' },
      { id: 'a4', text: 'Es gibt keinen Unterschied; beide Begriffe bezeichnen exakt denselben Übersetzungsvorgang.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Ein Compiler übersetzt den Quelltext Ahead-of-Time vollständig in Maschinencode (1 Befehl = mehrere Maschinenbefehle). Ein Interpreter liest das Programm zur Laufzeit Anweisung für Anweisung ein und erzeugt kein eigenständiges Kompilat.'
  },
  {
    id: 'ex-java-01-ihk-3',
    topicSlug: java01Slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Welche Aufgabe übernimmt der Linker im klassischen C/C++-Build-Prozess (Folie 6)?',
    options: [
      { id: 'a1', text: 'Er verknüpft den Objektcode (Prog.obj) mit Bibliotheksdateien (xxx.lib) und erzeugt die ausführbare Datei Prog.exe.' },
      { id: 'a2', text: 'Er bindet Header-Dateien wie iostream.h in den Quellcode ein und erzeugt Prog.i.' },
      { id: 'a3', text: 'Er übersetzt Prog.cpp direkt in Assemblercode.' },
      { id: 'a4', text: 'Er startet das Programm direkt auf dem Prozessor, ohne eine Datei auf der Festplatte anzulegen.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Der Linker (Stufe 4 bei C/C++) verbindet die vom Compiler generierte Objektdatei (Prog.obj) mit vorkompilierten statischen Bibliotheken (z. B. xxx.lib) und erstellt daraus die fertige, ausführbare Maschinencodedatei (Prog.exe).'
  },
  {
    id: 'ex-java-01-ihk-4',
    topicSlug: java01Slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welches Ergebnis entsteht bei der Ausführung des Befehls „javac Prog.java“ auf der Kommandozeile?',
    options: [
      { id: 'a1', text: 'Die Datei Prog.class, die plattformunabhängigen Java-Bytecode enthält.' },
      { id: 'a2', text: 'Eine ausführbare Datei Prog.exe mit nativem x86-Maschinencode.' },
      { id: 'a3', text: 'Eine temporäre C++-Datei Prog.cpp zur weiteren Kompilierung.' },
      { id: 'a4', text: 'Das Programm wird sofort gestartet und das Konsolenfenster öffnet sich.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Der Java-Compiler heißt javac. Er übersetzt den Quellcode (Prog.java) in plattformneutralen Bytecode und speichert ihn in der Datei Prog.class ab. Gestartet wird das Programm erst mit dem Befehl „java Prog“.'
  },
  {
    id: 'ex-java-01-ihk-5',
    topicSlug: java01Slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Warum erzeugt Java nicht direkt nativen Maschinencode für den lokalen Prozessor?',
    options: [
      { id: 'a1', text: 'Damit der Bytecode auf jedem Betriebssystem unverändert ausgeführt werden kann, sofern dort eine passende Java Virtual Machine (JVM) installiert ist.' },
      { id: 'a2', text: 'Weil Java-Programme grundsätzlich zu groß sind, um als Maschinencode gespeichert zu werden.' },
      { id: 'a3', text: 'Weil Prozessoren aus Sicherheitsgründen keinen Maschinencode ausführen dürfen.' },
      { id: 'a4', text: 'Damit man den Quelltext vor der Ausführung nicht mehr auf Syntaxfehler prüfen muss.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Das Kernprinzip von Java lautet „Write Once, Run Anywhere“ (WORA). Der Bytecode ist neutral; die jeweilige systemspezifische JVM übersetzt ihn zur Laufzeit in die passenden Prozessor-Maschinenbefehle.'
  },
  {
    id: 'ex-java-01-praxis-1',
    topicSlug: java01Slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'Praxis-Szenario 1: Fehleranalyse in der C++ Build-Pipeline\nEin Auszubildender kompiliert ein C++-Programm mit „bcc32 Prog.cpp“. Er erhält zwei verschiedene Fehlermeldungen:\nFehler A: „Syntax error: Missing semicolon in Prog.cpp at line 14“\nFehler B: „Unresolved external symbol _cout referenced in Prog.obj“\n\nFrage: In welcher jeweiligen Stufe der Build-Pipeline (Präprozessor, Compiler oder Linker) ist Fehler A aufgetreten, und in welcher Stufe Fehler B? Begründe deine Antwort anhand der verarbeiteten Dateitypen.',
    explanation: `Musterlösung aus den Prinzipien der Build-Pipeline:
1. Fehler A tritt in der Compiler-Phase auf:
   Der Compiler analysiert die Syntax des vorverarbeiteten Quelltexts (Prog.i). Ein fehlendes Semikolon ist ein klassischer Syntaxfehler, der verhindert, dass die Objektdatei (Prog.obj) erzeugt werden kann.

2. Fehler B tritt in der Linker-Phase auf:
   Der Quellcode war syntaktisch korrekt und wurde erfolgreich in Prog.obj übersetzt. Beim Verknüpfen stellt der Linker jedoch fest, dass die Implementierung der Funktion bzw. des Objekts „cout“ in den angegebenen Bibliotheken (.lib) fehlt. Es handelt sich um ein fehlendes externes Symbol, das erst beim Linken aufgelöst wird.`
  },
  {
    id: 'ex-java-01-praxis-2',
    topicSlug: java01Slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'Praxis-Szenario 2: Architekturentscheidung für den IT-Betrieb\nAls Fachinformatiker für Systemintegration sollst du für zwei Aufgaben eine Technologie empfehlen:\nAufgabe 1: Ein stündliches Server-Wartungsskript, das Logdateien durchsucht, archiviert und bei Bedarf flexibel vom Admin angepasst werden muss.\nAufgabe 2: Ein hochperformantes Bildverarbeitungstool, das große Datenmengen in Echtzeit umrechnet und maximale CPU-Leistung erfordert.\n\nFrage: Empfiehl jeweils ein Paradigma (Compiler oder Interpreter) und begründe deine Entscheidung anhand von Ausführungsgeschwindigkeit, Entwicklungszyklus und Systemvoraussetzungen.',
    explanation: `Musterlösung:
1. Für Aufgabe 1 (Wartungsskript): Interpreter-Sprache (z. B. Python, Bash).
   Begründung:
   - Schnelle Anpassbarkeit ohne zeitaufwendigen Kompilier- und Link-Schritt.
   - Der Administrator kann den Text direkt im Editor bearbeiten und sofort ausführen.
   - Die geringere Rechengeschwindigkeit fällt bei I/O- und Wartungsaufgaben nicht ins Gewicht.

2. Für Aufgabe 2 (Bildverarbeitungstool): Compiler-Sprache (z. B. C++, Rust oder Go).
   Begründung:
   - Maximale Ausführungsgeschwindigkeit, da der Code vorab in hochoptimierten Maschinencode übersetzt wird.
   - Kein Interpreter-Overhead bei datenintensiven mathematischen Schleifen.
   - Läuft als eigenständige Binärdatei (.exe) ohne Abhängigkeit von installierten Interpreter-Laufzeiten.`
  },
  {
    id: 'ex-java-01-praxis-3',
    topicSlug: java01Slug,
    type: 'technical-problem',
    difficulty: 'hard',
    question: 'Praxis-Szenario 3: Java-Bereitstellung auf heterogenen Systemen\nEin Entwickler hat unter Windows mit „javac Prog.java“ das Programm erfolgreich übersetzt und die Datei „Prog.class“ generiert. Diese Datei wird nun per SCP auf einen Ubuntu-Linux-Server (ARM64-Architektur) kopiert.\n\nFrage:\n1. Muss die Datei auf dem Linux-Server erneut mit javac kompiliert werden? Begründe deine Antwort.\n2. Was benötigt der Linux-Server zwingend, damit der Befehl „java Prog“ ausgeführt werden kann?\n3. Welches Architektur-Konzept schützt das Programm davor, hardwareabhängig zu sein?',
    explanation: `Musterlösung:
1. Nein, die Datei Prog.class muss auf dem Linux-Server NICHT neu kompiliert werden.
   Begründung: Java-Bytecode ist vollständig plattformunabhängig und enthält keine architekturspezifischen CPU-Befehle von Windows oder x86.

2. Der Linux-Server benötigt zwingend eine für Linux-ARM64 entwickelte Java Virtual Machine (JVM bzw. Java Runtime Environment / JRE / JDK). Ohne JVM kann das Betriebssystem die .class-Datei nicht starten.

3. Das Schutzkonzept ist die Java Virtual Machine (JVM):
   Sie fungiert als virtuelle Zwischenschicht („Software-Prozessor“). Während der Bytecode universell bleibt, übersetzt die spezifische ARM64-Linux-JVM den Bytecode zur Laufzeit in native ARM64-Maschinenbefehle („Write Once, Run Anywhere“).`
  }
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-java-01-1',
    lessonId: java01LessonId,
    type: 'multiple-choice',
    question: 'Welche Aussage beschreibt das Verhältnis zwischen Assembler und Maschinensprache korrekt?',
    answers: [
      { id: 'a1', text: 'Ein Assemblerbefehl entspricht exakt einem Maschinenbefehl (1:1).' },
      { id: 'a2', text: 'Ein Assemblerbefehl entspricht stets mehreren Maschinenbefehlen (1:n).' },
      { id: 'a3', text: 'Assembler ist vollkommen plattformunabhängig wie Java.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Assembler bietet lediglich lesbare Textkürzel (Mnemonics) für binäre Prozessor-Befehle. Es gilt die strikte 1:1-Zuordnung.',
    difficulty: 'easy',
    tags: ['Java', 'Compiler & Interpreter']
  },
  {
    id: 'fc-java-01-2',
    lessonId: java01LessonId,
    type: 'multiple-choice',
    question: 'Wie verhält sich die Anzahl der Anweisungen bei höheren compilierten Sprachen?',
    answers: [
      { id: 'a1', text: 'Ein Hochsprachenbefehl wird in mehrere Maschinenbefehle übersetzt (1:n).' },
      { id: 'a2', text: 'Ein Hochsprachenbefehl entspricht genau einem Maschinenbefehl (1:1).' },
      { id: 'a3', text: 'Hochsprachen werden niemals in Maschinenbefehle übersetzt.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Höhere Programmiersprachen abstrahieren von der Hardware. Eine Anweisung wie DISPLAY oder printf erfordert in der Praxis Dutzende Maschinenbefehle.',
    difficulty: 'easy',
    tags: ['Java', 'Compiler & Interpreter']
  },
  {
    id: 'fc-java-01-3',
    lessonId: java01LessonId,
    type: 'multiple-choice',
    question: 'Welches Kernmerkmal unterscheidet die Ausführung durch einen Interpreter?',
    answers: [
      { id: 'a1', text: 'Er übersetzt und führt das Programm zeilenweise zur Laufzeit aus, ohne eine .exe-Datei zu erzeugen.' },
      { id: 'a2', text: 'Er erzeugt vorab eine optimierte Maschinencodedatei auf der Festplatte.' },
      { id: 'a3', text: 'Er benötigt keinen Prozessor zur Ausführung.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Ein Interpreter liest den Quellcode während der Programmausführung Schritt für Schritt ein, übersetzt die aktuelle Zeile und lässt sie sofort ausführen.',
    difficulty: 'easy',
    tags: ['Java', 'Compiler & Interpreter']
  },
  {
    id: 'fc-java-01-4',
    lessonId: java01LessonId,
    type: 'multiple-choice',
    question: 'Welche Dateiart erzeugt der Java-Compiler beim Aufruf von „javac Prog.java“?',
    answers: [
      { id: 'a1', text: 'Prog.class (plattformunabhängiger Bytecode)' },
      { id: 'a2', text: 'Prog.exe (nativer Maschinencode)' },
      { id: 'a3', text: 'Prog.obj (Objektcode für den Linker)' }
    ],
    correctAnswer: 'a1',
    explanation: 'javac erzeugt eine .class-Datei. Sie enthält Bytecode für die Java Virtual Machine und ist auf jedem Betriebssystem identisch lauffähig.',
    difficulty: 'easy',
    tags: ['Java', 'Compiler & Interpreter']
  },
  {
    id: 'fc-java-01-5',
    lessonId: java01LessonId,
    type: 'multiple-choice',
    question: 'Welche Aufgabe übernimmt die Java Virtual Machine (JVM) bei der Programmausführung?',
    answers: [
      { id: 'a1', text: 'Sie liest den Bytecode (.class) und übersetzt ihn zur Laufzeit in maschinenspezifische Prozessor-Befehle.' },
      { id: 'a2', text: 'Sie übersetzt den Java-Quellcode (.java) in C++-Code.' },
      { id: 'a3', text: 'Sie dient ausschließlich als Texteditor für Java-Entwickler.' }
    ],
    correctAnswer: 'a1',
    explanation: 'Die JVM ist ein Software-Prozessor. Sie nimmt den neutralen Bytecode entgegen und wandelt ihn in die für die reale CPU passenden Maschinenbefehle um.',
    difficulty: 'easy',
    tags: ['Java', 'Compiler & Interpreter']
  }
]

export const compilerInterpreterTopic: Topic = {
  id: java01LessonId,
  slug: java01Slug,
  moduleSlug: 'java',
  title: 'Vom Quellcode zum laufenden Programm – Compiler und Interpreter',
  shortIntro: 'Wie Software entsteht: Maschinensprache, Assembler, Compiler, Interpreter, die C/C++-Pipeline und das Java-JVM-Modell im Detail.',
  order: 1,
  content,
  exercises,
  flashcards
}
