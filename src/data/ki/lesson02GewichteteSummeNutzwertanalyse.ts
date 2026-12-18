import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'gewichtete-summe-und-nutzwertanalyse'
const lessonId = 'topic-ki-02-gewichtete-summe-und-nutzwertanalyse'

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
    'Für eine gegebene Entscheidungsregel passende **Gewichte** `w1, w2, w3` bei festem **Bias** bestimmen (**Übungsaufgabe Festival**, Folien 13–16).',
    'Alle möglichen Eingangskombinationen systematisch überprüfen, ob `Output > 0` bzw. `Output <= 0` erfüllt ist.',
    'Im separaten Abschnitt **Prüfungstransfer – Nutzwertanalyse** erkennen, dass die gewichtete Summe eines künstlichen Neurons mathematisch der **Nutzwertanalyse** aus der IHK-AP1 entspricht.'
  ),

  h('1. KI-Kernübung: Festival-Entscheidung mit einem Neuron (Folien 13–16)'),
  p('Paul liebt Open-Air-Festivals – aber nicht bedingungslos. Drei binäre Kriterien (`ja = 1`, `nein = 0`) bestimmen seine Entscheidung:'),
  list(
    '**1.) Ist das Wetter gut?** (`x1`: `1` = ja, `0` = nein)',
    '**2.) Gibt es eine Busverbindung?** (`x2`: `1` = ja, `0` = nein)',
    '**3.) Kommt sein Freund mit?** (`x3`: `1` = ja, `0` = nein)'
  ),
  p('**Entscheidungsregel (Folie 14):** Wenn das Wetter gut ist, geht er auf jeden Fall. Wenn es eine Busverbindung gibt **UND** sein Freund mitkommt, geht er auch. Ansonsten geht er nicht. Ein Neuron soll diese Entscheidung fällen: `Output > 0` bedeutet **hingehen**, `Output <= 0` bedeutet **zu Hause bleiben**.'),
  p('Der **Bias (Schwellwert)** steht auf Folie 15 bereits fest: **`b = -5`**. Gesucht sind passende Gewichte `w1`, `w2` und `w3`.'),
  illustration(
    'ki-festival-neuron',
    'Festival-Neuron mit festem Bias -5 und der offiziellen Beispiellösung w1 = 6, w2 = 4, w3 = 2 (Folien 15–16).'
  ),

  h('Überprüfung der offiziellen Lösung (w1 = 6, w2 = 4, w3 = 2)', 3),
  p('Folie 16 gibt als **mögliche Lösung** `w1 = 6`, `w2 = 4`, `w3 = 2` an. Die folgende Tabelle (ergänzende Vollständigkeitsprobe) zeigt, dass alle acht möglichen Eingangskombinationen exakt die gewünschte Entscheidung liefern:'),
  table(['Wetter (x1)', 'Bus (x2)', 'Freund (x3)', 'Rechnung: 6·x1 + 4·x2 + 2·x3 - 5', 'Output', 'Entscheidung'], [
    ['0', '0', '0', '`0 + 0 + 0 - 5`', '`-5` (≤ 0)', 'Zu Hause bleiben'],
    ['0', '0', '1', '`0 + 0 + 2 - 5`', '`-3` (≤ 0)', 'Zu Hause bleiben'],
    ['0', '1', '0', '`0 + 4 + 0 - 5`', '`-1` (≤ 0)', 'Zu Hause bleiben'],
    ['0', '1', '1', '`0 + 4 + 2 - 5`', '`+1` (> 0)', '**Hingehen** (Bus UND Freund)'],
    ['1', '0', '0', '`6 + 0 + 0 - 5`', '`+1` (> 0)', '**Hingehen** (Wetter gut)'],
    ['1', '0', '1', '`6 + 0 + 2 - 5`', '`+3` (> 0)', '**Hingehen** (Wetter gut)'],
    ['1', '1', '0', '`6 + 4 + 0 - 5`', '`+5` (> 0)', '**Hingehen** (Wetter gut)'],
    ['1', '1', '1', '`6 + 4 + 2 - 5`', '`+7` (> 0)', '**Hingehen** (alle Kriterien)'],
  ]),
  tip('Es gibt mehrere gültige Gewichtskombinationen (z. B. auch `w1 = 6, w2 = 3, w3 = 3`). Entscheidend ist immer: `w1 > 5`, `w2 <= 5`, `w3 <= 5` und `w2 + w3 > 5`.'),

  h('2. Prüfungstransfer – Nutzwertanalyse (AP1 Wirtschaftslehre)'),
  note(
    'Hinweis zur Einordnung: Die drei im Archiv unter `KI/uebung/` abgelegten PDFs (`A01`–`A03`) stammen ursprünglich aus dem Prüfungsbereich **Wirtschaftslehre (IHK AP1)**. Sie sind kein KI-Kernthema, bilden aber einen direkten **Prüfungstransfer**: Die **Nutzwertanalyse** berechnet für jede Alternative eine **gewichtete Summe** (`Σ Punkte × Gewichtung`) – also genau dieselbe mathematische Grundoperation wie ein künstliches Neuron (nur ohne Bias).'
  ),

  h('Aufgabe 1 – Nutzwertanalyse AP1 Frühjahr 2023 (A01)', 3),
  p('In `A01_Nutzwerrtanalyse_AP1_23f.pdf` sollen vier Endgeräte (Notebook, All-in-One-PC, Thin-Client, Desktop) anhand von sechs Kriterien (Platzbedarf 15 %, Ergonomie 20 %, Performance 10 %, Verfügbarkeit 20 %, Kosten f. Wartung und Erweiterung 15 %, Preis 20 %) auf einer Skala von 1 bis 4 bewertet werden (`gP = Punkte × Gewichtung`).'),
  note(
    'Keine Musterlösung für A01: Das im Archiv enthaltene PDF zeigt ausschließlich die unvollständige Bewertungsmatrix (Teilaufgabe b), enthält jedoch **nicht** die zugehörige Modell- und Preisbeschreibung aus dem Original-IHK-Aufgabensatz. Ohne diese Ausgangsdaten lassen sich die leeren Punktzellen (z. B. Zeile „Preis“) nicht eindeutig bestimmen; es wird daher bewusst keine Musterlösung konstruiert.'
  ),

  h('Aufgabe 2 – Nutzwertanalyse AP1 Frühjahr 2024: KustoFlex GmbH (A02)', 3),
  p('In `A02_Nutzwerrtanalyse_AP1_24f.pdf` werden vier Firmenangebote für fünf CAD-Arbeitsplätze bewertet. Alle fehlenden Werte lassen sich rechnerisch eindeutig aus den vorgegebenen Zeilen-, Spalten- und Gewichtungssummen ableiten.'),
  insight(
    'Ergänzende Musterlösung – nicht vom Dozenten bereitgestellt (A02)',
    'Fehlende Gewichtung **Preis** = `100 - (20 + 25 + 40) = 15`. Fehlende Punkte: **Unternehmen 1 (RAM)** = `100 / 25 = 4` (Probe Spaltensumme: `3+4+2+3 = 12`); **Unternehmen 2 (Monitor)** = `40 / 40 = 1` (Probe: `2+3+1+4 = 10`); **Unternehmen 4 (Grafikkarte)** = `60 / 20 = 3` (Probe: `3+3+4+1 = 11`). Fehlende gewichtete Werte: **Unternehmen 4 (Monitor)** = `4 × 40 = 160`. Gesamtsummen: **Unternehmen 2** = `40 + 75 + 40 + 60 = 215`; **Unternehmen 4** = `60 + 75 + 160 + 15 = 310`.'
  ),
  table(['Kriterium', 'Gewichtung', 'U1 (Pkt / Gew.)', 'U2 (Pkt / Gew.)', 'U3 (Pkt / Gew.)', 'U4 (Pkt / Gew.)'], [
    ['Grafikkarte', '20', '3 / 60', '2 / 40', '4 / 80', '**3** / 60'],
    ['Arbeitsspeicher (RAM)', '25', '**4** / 100', '3 / 75', '4 / 100', '3 / 75'],
    ['Monitor', '40', '2 / 80', '**1** / 40', '4 / 160', '4 / **160**'],
    ['Preis', '**15**', '3 / 45', '4 / 60', '1 / 15', '1 / 15'],
    ['**Summe**', '**100**', '**12 / 285**', '**10 / 215**', '**13 / 355**', '**11 / 310**'],
  ]),
  p('**Rangfolge (ergänzende Musterlösung – nicht vom Dozenten bereitgestellt):** 1. **Unternehmen 3 (355)** → 2. **Unternehmen 4 (310)** → 3. **Unternehmen 1 (285)** → 4. **Unternehmen 2 (215)**.'),

  h('Aufgabe 3 – Nutzwertanalyse AP1 Herbst 2022: Angebotsvergleich (A03)', 3),
  p('In `A03_Nutzwerrtanalyse_AP1_22h.pdf` sollen drei Lieferanten für 30 mobile, robuste Geräte verglichen werden. Zuerst wird der **Bezugspreis pro Stück** ermittelt, anschließend erfolgt die gewichtete Bewertung auf einer Skala von `1` (schwach) bis `3` (sehr gut).'),
  insight(
    'Ergänzende Musterlösung – nicht vom Dozenten bereitgestellt (A03)',
    '**Bezugspreise pro Stück:** Noteplus AG = `1.000 EUR + 15 EUR = 1.015 EUR` („Ab Werk“: Käufer trägt Lieferkosten); Notebook-Clever.de = `1.100 EUR` („Frachtfrei“: Fracht trägt der Lieferant); PC-Genie KG = `1.300 EUR` („Frei Haus“: keine Lieferkosten für den Käufer). Damit ist Noteplus AG am günstigsten (`3` Punkte), Notebook-Clever.de im Mittelfeld (`2` Punkte) und PC-Genie KG am teuersten (`1` Punkt).'
  ),
  table(['Kriterium', 'Gewichtung', 'Noteplus AG (Pkt / Gew.)', 'Notebook-Clever.de (Pkt / Gew.)', 'PC-Genie KG (Pkt / Gew.)'], [
    ['Bezugspreis', '11', '3 / 33', '2 / 22', '1 / 11'],
    ['Lieferzeit (5 / 3 / 1 Wo.)', '8', '1 / 8', '2 / 16', '3 / 24'],
    ['Qualität (Gut / Durchschn. / Sehr gut)', '9', '2 / 18', '1 / 9', '3 / 27'],
    ['Erfahrung (Kundenrückmeldungen)', '5', '1 / 5', '2 / 10', '3 / 15'],
    ['**Gesamtsumme**', '**33**', '**64**', '**57**', '**77**'],
  ]),
  p('**Entscheidung (ergänzende Musterlösung – nicht vom Dozenten bereitgestellt):** Der geeignete Lieferant ist die **PC-Genie KG, Frankfurt** mit **77 Punkten** (vor Noteplus AG mit 64 und Notebook-Clever.de mit 57 Punkten).'),

  h('Originalquellen & Arbeitsblätter'),
  list(
    '[Präsentation: Wie funktioniert KI? – Teil 1 (PDF, Folien 13–16)](/resources/ki/text/KI_lang_v4_Druckfassung_1.pdf)',
    '[Arbeitsblatt A01: Nutzwertanalyse AP1 Frühjahr 2023 (PDF)](/resources/ki/uebung/A01_Nutzwerrtanalyse_AP1_23f.pdf)',
    '[Arbeitsblatt A02: Nutzwertanalyse AP1 Frühjahr 2024 (PDF)](/resources/ki/uebung/A02_Nutzwerrtanalyse_AP1_24f.pdf)',
    '[Arbeitsblatt A03: Nutzwertanalyse AP1 Herbst 2022 (PDF)](/resources/ki/uebung/A03_Nutzwerrtanalyse_AP1_22h.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-ki-02-festival-check',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Festival-Neuron (Folie 16): Bias = -5, Gewichte w1 = 6 (Wetter), w2 = 4 (Bus), w3 = 2 (Freund). Welchen Output ergibt schlechtes Wetter (0), Bus vorhanden (1) und Freund kommt mit (1)?',
    options: [
      { id: 'a', text: '1 (Output > 0, Paul geht zum Festival)' },
      { id: 'b', text: '-1 (Output <= 0, Paul bleibt zu Hause)' },
      { id: 'c', text: '7 (Output > 0, Paul geht zum Festival)' },
    ],
    correctAnswer: 'a',
    explanation: '0*6 + 1*4 + 1*2 + (-5) = 6 - 5 = 1 > 0. Da Bus UND Freund erfüllt sind, geht Paul zum Festival.',
  },
  {
    id: 'ex-ki-02-nwa-bridge',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welche mathematische Gemeinsamkeit verbindet die Nutzwertanalyse (AP1) mit einem künstlichen Neuron?',
    options: [
      { id: 'a', text: 'Beide berechnen eine gewichtete Summe aus Eingangs- bzw. Punktwerten und zugehörigen Gewichten.' },
      { id: 'b', text: 'Beide verwenden zwingend eine quadratische Ableitung.' },
      { id: 'c', text: 'Beide arbeiten ausschließlich mit negativen Bias-Werten.' },
    ],
    correctAnswer: 'a',
    explanation: 'Sowohl das künstliche Neuron (Summe aus input * gewicht + bias) als auch die Nutzwertanalyse (Summe aus Punkte * Gewichtung) basieren auf der gewichteten Summe.',
  },
  {
    id: 'ex-ki-02-a02-rank',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Prüfungstransfer A02 (AP1 Frühjahr 2024 – KustoFlex GmbH): Welches Unternehmen erzielt in der Nutzwertanalyse die höchste gewichtete Gesamtpunktzahl?',
    options: [
      { id: 'a', text: 'Unternehmen 3 (355 Punkte)' },
      { id: 'b', text: 'Unternehmen 4 (310 Punkte)' },
      { id: 'c', text: 'Unternehmen 1 (285 Punkte)' },
    ],
    correctAnswer: 'a',
    explanation: 'Ergänzende Musterlösung – nicht vom Dozenten bereitgestellt: Unternehmen 3 erreicht 355 Punkte, gefolgt von Unternehmen 4 (310), Unternehmen 1 (285) und Unternehmen 2 (215).',
  },
  {
    id: 'ex-ki-02-a03-winner',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Prüfungstransfer A03 (AP1 Herbst 2022): Welcher Lieferant gewinnt den gewichteten Angebotsvergleich?',
    options: [
      { id: 'a', text: 'PC-Genie KG, Frankfurt (77 Punkte)' },
      { id: 'b', text: 'Noteplus AG, Mainz (64 Punkte)' },
      { id: 'c', text: 'Notebook-Clever.de, Berlin (57 Punkte)' },
    ],
    correctAnswer: 'a',
    explanation: 'Ergänzende Musterlösung – nicht vom Dozenten bereitgestellt: PC-Genie KG erzielt trotz höchstem Preis durch Bestwerte bei Lieferzeit, Qualität und Erfahrung 77 Punkte.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-ki-02-festival-solution',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welche Gewichte (w1, w2, w3) nennt Folie 16 als mögliche Lösung für das Festival-Neuron bei Bias -5?',
    correctAnswer: 'w1 = 6 (Wetter), w2 = 4 (Bus), w3 = 2 (Freund).',
    explanation: 'Wetter allein ergibt 6 - 5 = 1 > 0; Bus und Freund zusammen ergeben 4 + 2 - 5 = 1 > 0; Bus allein (-1) oder Freund allein (-3) bleiben <= 0.',
    tags: ['KI', 'Festival', 'Gewichte'],
  },
  {
    id: 'fc-ki-02-nwa-formula',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Wie wird der gewichtete Punktwert (gP) pro Kriterium in einer Nutzwertanalyse berechnet?',
    correctAnswer: 'Gewichtete Punkte = Punkte × Gewichtung; anschließend werden alle gewichteten Punkte einer Alternative summiert.',
    explanation: 'Das Prinzip entspricht der gewichteten Summe im künstlichen Neuron.',
    tags: ['Nutzwertanalyse', 'AP1', 'Gewichtete Summe'],
  },
  {
    id: 'fc-ki-02-lieferbedingungen',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Wie wirken sich die Lieferbedingungen „Ab Werk“, „Frachtfrei“ und „Frei Haus“ auf den Bezugspreis aus (A03)?',
    correctAnswer: 'Bei „Ab Werk“ trägt der Käufer die Lieferkosten (Aufschlag auf den Bareinkaufspreis); bei „Frachtfrei“ und „Frei Haus“ trägt der Lieferant die Frachtkosten.',
    explanation: 'In A03: Noteplus AG (Ab Werk) 1.000 + 15 = 1.015 EUR; Notebook-Clever.de (Frachtfrei) 1.100 EUR; PC-Genie KG (Frei Haus) 1.300 EUR.',
    tags: ['Nutzwertanalyse', 'AP1', 'Bezugspreis'],
  },
]

export const ki02GewichteteSummeNutzwertanalyseTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'ki',
  title: '2. Gewichtete Summe in der Praxis: Festival-Neuron & Prüfungstransfer Nutzwertanalyse',
  shortIntro: 'Entscheidungs-Neuron „Festival“ (Folien 13–16) sowie separater Abschnitt „Prüfungstransfer – Nutzwertanalyse“ mit den drei AP1-Arbeitsblättern.',
  order: 2,
  content,
  exercises,
  flashcards,
}
