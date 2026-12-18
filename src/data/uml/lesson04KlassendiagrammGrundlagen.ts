import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'klassendiagramm-attribute-operationen'
const lessonId = 'topic-uml-04-klassendiagramm-grundlagen'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const insight = (title: string, text: string): ContentBlock => ({ type: 'insight', title, text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Den Unterschied zwischen einem konkreten **Objekt** (Objektdiagramm mit Attributwerten) und einer **Klasse** (Klassendiagramm mit Attributtypen) erklären.',
    'Die drei Bereiche einer UML-Klasse (**Name**, **Zustand / Attribute**, **Verhalten / Operationen**) anhand des Beispiels `Feuerzeug` (`T03`) korrekt aufbauen.',
    'Sichtbarkeitsmodifikatoren (`+`, `-`, `#`) sowie die exakte UML-Methodensignatur `+ operationsName(parameterName: parameterTyp): rückgabeTyp` anwenden.',
    'Aus einem Objektdiagramm (`A3.03` Wecker) oder einer Javadoc-Datei (`A3.06` `Zigaretten.html`) ein vollständiges UML-Klassendiagramm ableiten.'
  ),

  h('1. Klasse, Zustand und Verhalten am Beispiel Feuerzeug (T03)'),
  p('Das Klassendiagramm beschreibt, was allen Objekten einer Art **gemeinsam** ist. Man sagt: **„Ein Objekt hat einen Zustand und ein Verhalten.“**'),
  list(
    '**Zustand (Attribute):** Eigenschaften mit ihren Datentypen (z. B. `- fuellstand: ganze Zahl`), **nicht** die konkreten Attributwerte!',
    '**Verhalten (Operationen / Methoden):** Aktionen, die man an einem Objekt ausführen kann – eine Operation kann den Zustand des Objekts verändern, Parameter annehmen und/oder einen Rückgabewert liefern.'
  ),
  illustration(
    'uml-class-feuerzeug',
    'UML-Klassendiagramm „Feuerzeug“ nach T03_Klassendiagramm_Feuerzeug.pdf.'
  ),

  h('2. Schreibweise für Attribute, Operationen und Sichtbarkeit'),
  table(['Bestandteil', 'UML-Syntax', 'Wichtige Regeln laut T03'], [
    ['Sichtbarkeit (Access modifier)', '`+` public · `−` private · `#` protected', 'Attribute sind in der Regel private (`−`, Kapselung), Schnittstellen-Operationen public (`+`).'],
    ['Attribut', '`− attributName: attributTyp`', 'Zuerst der Name, dann Doppelpunkt, dann der Typ (andersherum als in Java!).'],
    ['Operation (Methode)', '`+ operationsName(paramName: paramTyp): rückgabeTyp`', 'Parameter und Rückgabetyp sind optional, die **runden Klammern `()` sind Pflicht**! Mehrere Parameter werden durch Komma getrennt.'],
  ]),
  tip('Achtung beim Wechsel zwischen Java und UML: In Java steht der Typ **vor** dem Namen (`int fuellstand`), in UML steht der Typ **hinter dem Doppelpunkt** (`- fuellstand: int`)!'),

  h('3. Vom Objektdiagramm zur Klasse: Wecker (A3.03)'),
  p('In `A3.03_Klassendiagramm_Wecker.pdf` ist ein konkretes Objektdiagramm gegeben: `meinWecker: Wecker` mit konkreten Werten (`farbe = rot`, `uhrzeit = 10:11:48`, `weckzeit = 02:10`, `wecktonIstAktiviert = nein`, `uhrLaeuft = nein`, `lampeLeuchtet = nein`, `weckerKlingelt = nein`, `snoozeLaeuft = nein`).'),
  p('Für das **Klassendiagramm `Wecker`** werden die konkreten Werte durch **Attributtypen** ersetzt (z. B. `Farbe`, `Zeit`, `boolean`), und die Operationen ergeben sich aus dem Anwendungsfalldiagramm `A1.02` (`+ lichtAnschalten()`, `+ uhrzeitStellen(zeit: Zeit)`, `+ weckzeitStellen(zeit: Zeit)`, `+ wecktonAktivieren()`, `+ wecktonDeaktivieren()`, `+ getUhrzeit(): Zeit`, `+ getWeckzeit(): Zeit`).'),

  h('4. Von der Javadoc zum Klassendiagramm: Zigaretten (A3.06)'),
  p('In `A3.06_Klassendiagramm_Zigaretten.pdf` analysierst du die HTML-Javadoc `Zigaretten.html` (bekannt aus dem Java-Kurs `Kiosk.java`). Private Attribute erscheinen nicht direkt in der Javadoc – man schließt aus dem Konstruktor und den drei öffentlichen `get`-Methoden auf sie:'),
  table(['Javadoc-Methode in Zigaretten.html', 'Abgeleitetes UML-Attribut', 'UML-Operation'], [
    ['`String getMarke()`', '`− marke: String`', '`+ getMarke(): String`'],
    ['`double getMgNikotin()`', '`− mgNikotin: double`', '`+ getMgNikotin(): double`'],
    ['`int getMgTeer()`', '`− mgTeer: int`', '`+ getMgTeer(): int`'],
  ]),
  insight(
    'Ergänzende Lösungshilfe zu A3.06 (Konstruktor)',
    'Zusätzlich zeigt `Zigaretten.html` den öffentlichen Konstruktor `+ Zigaretten(marke: String, mgNikotin: double, mgTeer: int)`, der genau dieselben drei Attribute initialisiert.'
  ),
  note('Die Original-Javadoc `Zigaretten.html` kannst du direkt über den Link unten im Browser öffnen und prüfen.'),

  h('Downloads & Originalquellen'),
  list(
    '[Fachskript T03: Klassendiagramm Feuerzeug (PDF)](/resources/uml/text/T03_Klassendiagramm_Feuerzeug.pdf)',
    '[Übung A3.03: Klassendiagramm Wecker (PDF)](/resources/uml/uebung/u03_Klassendiagramm/A3.03_Klassendiagramm_Wecker.pdf)',
    '[Übung A3.06: Klassendiagramm Zigaretten (PDF)](/resources/uml/uebung/u03_Klassendiagramm/A3.06_Klassendiagramm_Zigaretten.pdf)',
    '[Original-Javadoc: Zigaretten.html](/resources/uml/uebung/u03_Klassendiagramm/A3.06_Klassendiagramm_Zigaretten/Zigaretten.html)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-uml-04-syntax',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welche Schreibweise entspricht exakt der UML-Notation für eine öffentliche Operation mit Parameter und Rückgabetyp laut `T03`?',
    options: [
      { id: 'a', text: '+ berechnePreis(menge: int): double' },
      { id: 'b', text: 'public double berechnePreis(int menge)' },
      { id: 'c', text: '- berechnePreis: double (int menge)' },
    ],
    correctAnswer: 'a',
    explanation: 'UML-Syntax: `+ operationsName(parameterName: parameterTyp): rückgabeTyp`.',
  },
  {
    id: 'ex-uml-04-obj-vs-class',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Was darf in einem UML-Klassendiagramm (im Gegensatz zum Objektdiagramm) in der Regel NICHT stehen?',
    options: [
      { id: 'a', text: 'Konkrete Attributwerte eines einzelnen Objekts wie `uhrzeit = 10:11:48`' },
      { id: 'b', text: 'Attributnamen und Datentypen' },
      { id: 'c', text: 'Operationen mit runden Klammern `()`' },
    ],
    correctAnswer: 'a',
    explanation: 'Aus T03 & A3.03: Das Klassendiagramm beschreibt die allgemeine Struktur (Attribute + Typen), keine konkreten Einzelobjekt-Werte.',
  },
  {
    id: 'ex-uml-04-visibility',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Wofür stehen die Sichtbarkeitssymbole `−` und `+` im UML-Klassendiagramm?',
    options: [
      { id: 'a', text: '− = private, + = public' },
      { id: 'b', text: '− = entfernen, + = hinzufügen' },
      { id: 'c', text: '− = statisch, + = abstrakt' },
    ],
    correctAnswer: 'a',
    explanation: 'In UML kennzeichnet `−` private (nur innerhalb der Klasse sichtbar) und `+` public (öffentlich zugänglich).',
  },
  {
    id: 'ex-uml-04-zigaretten',
    topicSlug: slug,
    type: 'technical-problem',
    difficulty: 'medium',
    question: 'A3.06: Warum zeigt `Zigaretten.html` keine Attribute an, und wie leitest du dennoch die drei Attribute der Klasse `Zigaretten` ab?',
    explanation: 'Ergänzende Lösung: Javadoc dokumentiert standardmäßig nur öffentliche (`public`) Elemente, während Attribute aus Gründen der Datenkapselung `private` (`−`) sind. Aus den drei öffentlichen Gettern `getMarke(): String`, `getMgNikotin(): double` und `getMgTeer(): int` (sowie dem Konstruktor) ergeben sich `− marke: String`, `− mgNikotin: double` und `− mgTeer: int`.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-uml-04-state',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Welche beiden Begriffe fasst der Leitsatz aus `T03` über jedes Objekt zusammen?',
    correctAnswer: '„Ein Objekt hat einen Zustand (Attribute) und ein Verhalten (Operationen/Methoden).“',
    explanation: 'Der Zustand steht im mittleren, das Verhalten im unteren Bereich der UML-Klasse.',
    tags: ['UML', 'Klassendiagramm'],
  },
  {
    id: 'fc-uml-04-parens',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Was ist bei einer UML-Operation optional und was ist Pflicht?',
    correctAnswer: 'Parameter und Rückgabetyp sind optional; die runden Klammern `()` sind Pflicht.',
    explanation: 'Aus T03: Durch die runden Klammern erkennt man sofort eine Operation im Unterschied zu einem Attribut.',
    tags: ['UML', 'Operationen'],
  },
  {
    id: 'fc-uml-04-order',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie notiert man ein privates Ganzzahl-Attribut `fuellstand` korrekt in UML?',
    correctAnswer: '- fuellstand: int (bzw. - fuellstand: ganze Zahl)',
    explanation: 'Sichtbarkeit, dann Attributname, dann Doppelpunkt und Datentyp.',
    tags: ['UML', 'Attribute'],
  },
]

export const uml04KlassendiagrammGrundlagenTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'uml',
  title: '4. Klassendiagramm – Klasse, Zustand, Verhalten & Javadoc',
  shortIntro: 'Aufbau einer UML-Klasse, Attribute vs. Attributwerte, Methodensignaturen, Sichtbarkeit und Ableitung aus Javadoc (T03, A3.03, A3.06).',
  order: 4,
  content,
  exercises,
  flashcards,
}
