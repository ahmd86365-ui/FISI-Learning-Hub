import type { ContentBlock, Exercise, FlashcardQuestion, Topic } from '../../types/content'

const slug = 'lernablauf-und-overfitting'
const lessonId = 'topic-ki-05-lernablauf-und-overfitting'

const h = (text: string, level: 2 | 3 | 4 = 2): ContentBlock => ({ type: 'heading', level, text })
const p = (text: string): ContentBlock => ({ type: 'paragraph', text })
const list = (...items: string[]): ContentBlock => ({ type: 'list', style: 'bullet', items })
const note = (text: string): ContentBlock => ({ type: 'note', text })
const tip = (text: string): ContentBlock => ({ type: 'exam-tip', text })
const table = (headers: string[], rows: string[][]): ContentBlock => ({ type: 'table', headers, rows })
const illustration = (component: string, caption?: string): ContentBlock => ({ type: 'illustration', component, caption })

const content: ContentBlock[] = [
  h('Lernziele'),
  list(
    'Den vollständigen **Lernablauf** eines künstlichen Neurons in einmalige Vorbereitungsschritte (1–4) und wiederholte Trainingsschritte (5–8) gliedern (Folien 49–51).',
    'Das Phänomen **Overfitting** am konkreten Heizungsbeispiel (`x = 1 °C` und `x = 20 °C`) rechnerisch nachweisen und erklären (Folien 52–54).',
    'Begründen, warum ein einzelner Trainingsfall nicht ausreicht, damit ein Neuron auf unbekannten Eingaben sinnvoll reagiert.'
  ),

  h('1. Der vollständige Lernablauf (Zusammenfassung, Folien 49–51)'),
  p('Folie 50 listet zunächst alle acht Schritte aus dem ersten Durchlauf auf. Folie 51 sortiert sie in die tatsächliche Programm- und Trainingsstruktur: Vier Schritte erfolgen **einmalig vor dem Training**, die anderen vier bilden die **Trainingsschleife**, die so lange wiederholt wird, bis eine ausreichende Genauigkeit erreicht ist.'),
  table(['Phase', 'Schritt', 'Aufgabe laut Folie 51'], [
    ['**Vorbereitung** (einmalig)', '1.', 'Trainingsdaten erstellen'],
    ['**Vorbereitung** (einmalig)', '2.', 'Fehlerfunktion bestimmen'],
    ['**Vorbereitung** (einmalig)', '3.', 'Steigungsfunktion (= Ableitung der Fehlerfunktion) ermitteln'],
    ['**Vorbereitung** (einmalig)', '4.', 'Zu erlernende Werte mit Zufallswerten initialisieren'],
    ['**Trainingsschleife** (wiederholen)', '5.', 'Ist-Output berechnen'],
    ['**Trainingsschleife** (wiederholen)', '6.', 'Fehler berechnen'],
    ['**Trainingsschleife** (wiederholen)', '7.', 'Aktuelle Steigung berechnen'],
    ['**Trainingsschleife** (wiederholen)', '8.', 'Zu erlernende Werte verbessern (update)'],
  ]),

  illustration(
    'ki-training-loop-overfitting',
    'Strukturierter Lernablauf (Folie 51) und Overfitting-Nachweis am gelernten Heizungs-Neuron (Folien 53–54).'
  ),

  h('2. Overfitting am Heizungsbeispiel (Folien 52–54)'),
  p('Im Test auf Folie 48 lieferte das gelernte Neuron (`w = 2`, `b = -3`) für den Trainingsfall `x = 2 °C` exakt `a = 1`. Doch was passiert, wenn die Heizungssteuerung auf **neue, unbekannte Temperaturen** trifft?'),
  table(['Testfall (Folie)', 'Temperatur x', 'Rechnung: a = x * 2 + (-3)', 'Output a', 'Verhalten der Heizung (ab a ≥ 1)'], [
    ['Trainingsfall (Folie 48)', '`2 °C`', '`2 * 2 + (-3)`', '`1`', 'Heizung an (entspricht `y = 1`) ✓'],
    ['Neuer Test (Folie 53)', '`1 °C`', '`1 * 2 + (-3)`', '`-1`', '**keine Heizung → zu kalt!** ✗'],
    ['Neuer Test (Folie 54)', '`20 °C`', '`20 * 2 + (-3)`', '`37`', '**Heizung heizt → zu warm!** ✗'],
  ]),
  p('Das Ergebnis ist für eine echte Heizung völlig verkehrt: Bei `1 °C` friert der Raum, bei `20 °C` heizt die Anlage auf Hochtouren. Das Neuron hat den **einen Trainingsfall (`x = 2, y = 1`) perfekt auswendig gelernt**, aber das eigentliche Problem („bei Kälte heizen, bei Wärme ausschalten“) nicht verallgemeinert. Genau dieses Phänomen nennt man **Overfitting** (Überanpassung).'),
  tip('Prüfungstipp: Merke dir den Unterschied zwischen **Trainingsfehler** und **Verhalten auf neuen Daten**. Ein Fehler von `0` auf den Trainingsdaten (wie bei `x = 2`) garantiert noch lange kein brauchbares Modell – erst der Test mit **unbekannten Eingaben** deckt Overfitting auf.'),
  note('Mit Folie 54 endet die vorhandene Präsentation „Wie funktioniert KI? – Teil 1“. Weiterführende Themen (z. B. mehrere Trainingsfälle, mehrere Schichten oder andere Aktivierungsfunktionen) sind nicht Bestandteil von Teil 1.'),

  h('Originalquelle'),
  list(
    '[Präsentation: Wie funktioniert KI? – Teil 1 (PDF, Folien 49–54)](/resources/ki/text/KI_lang_v4_Druckfassung_1.pdf)'
  ),
]

const exercises: Exercise[] = [
  {
    id: 'ex-ki-05-loop-steps',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'easy',
    question: 'Welche vier Schritte werden im strukturierten Lernablauf (Folie 51) wiederholt, bis eine ausreichende Genauigkeit erreicht ist?',
    options: [
      { id: 'a', text: 'Ist-Output berechnen, Fehler berechnen, aktuelle Steigung berechnen, Werte verbessern (update)' },
      { id: 'b', text: 'Trainingsdaten erstellen, Fehlerfunktion bestimmen, Steigungsfunktion ermitteln, Zufallswerte initialisieren' },
      { id: 'c', text: 'Zufallswerte neu würfeln, Bias ändern, Trainingsdaten löschen, Steigung ignorieren' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 51: Die Schritte 1–4 erfolgen einmalig vorab; die Schritte 5–8 bilden die wiederholte Trainingsschleife.',
  },
  {
    id: 'ex-ki-05-overfitting-cold',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Overfitting-Test (Folie 53): Das gelernte Heizungs-Neuron hat w = 2 und b = -3 (Heizung an ab a >= 1). Was passiert bei x = 1 °C?',
    options: [
      { id: 'a', text: 'Output a = -1 → keine Heizung (zu kalt)' },
      { id: 'b', text: 'Output a = 1 → Heizung schaltet an' },
      { id: 'c', text: 'Output a = 5 → Heizung heizt stark' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 53: a = 1 * 2 + (-3) = -1 < 1. Die Heizung bleibt bei 1 °C aus – obwohl es zu kalt ist.',
  },
  {
    id: 'ex-ki-05-overfitting-warm',
    topicSlug: slug,
    type: 'single-choice',
    difficulty: 'medium',
    question: 'Overfitting-Test (Folie 54): Welchen Output berechnet das gelernte Neuron (w = 2, b = -3) bei x = 20 °C?',
    options: [
      { id: 'a', text: 'Output a = 37 → Heizung heizt (zu warm)' },
      { id: 'b', text: 'Output a = -37 → keine Heizung' },
      { id: 'c', text: 'Output a = 1 → exakt richtig' },
    ],
    correctAnswer: 'a',
    explanation: 'Folie 54: a = 20 * 2 + (-3) = 37 >= 1. Die Heizung heizt bei 20 °C – viel zu warm.',
  },
]

const flashcards: FlashcardQuestion[] = [
  {
    id: 'fc-ki-05-prep-steps',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welche 4 Schritte erfolgen laut Folie 51 einmalig vor der Trainingsschleife?',
    correctAnswer: '1. Trainingsdaten erstellen, 2. Fehlerfunktion bestimmen, 3. Steigungsfunktion (Ableitung) ermitteln, 4. Zu erlernende Werte zufällig initialisieren.',
    explanation: 'Erst danach beginnt die wiederholte Trainingsschleife aus den Schritten 5 bis 8.',
    tags: ['KI', 'Lernablauf', 'Training'],
  },
  {
    id: 'fc-ki-05-loop-steps',
    lessonId,
    type: 'short-answer',
    difficulty: 'medium',
    question: 'Welche 4 Schritte werden in der Trainingsschleife (Folie 51) wiederholt?',
    correctAnswer: '5. Ist-Output berechnen, 6. Fehler berechnen, 7. Aktuelle Steigung berechnen, 8. Zu erlernende Werte verbessern (update).',
    explanation: 'Diese Schleife läuft, bis eine ausreichende Genauigkeit erreicht ist.',
    tags: ['KI', 'Lernablauf', 'Epoche'],
  },
  {
    id: 'fc-ki-05-overfitting',
    lessonId,
    type: 'short-answer',
    difficulty: 'easy',
    question: 'Woran zeigt sich Overfitting im Heizungsbeispiel (Folien 52–54)?',
    correctAnswer: 'Das Neuron liefert beim Trainingsfall x = 2 °C exakt a = 1, versagt aber bei neuen Temperaturen: bei 1 °C bleibt die Heizung aus (a = -1, zu kalt) und bei 20 °C heizt sie (a = 37, zu warm).',
    explanation: 'Ein einzelner Trainingsfall führt zu perfekter Anpassung an diesen Fall, aber nicht zu sinnvoller Verallgemeinerung.',
    tags: ['KI', 'Overfitting', 'Generalisierung'],
  },
]

export const ki05LernablaufOverfittingTopic: Topic = {
  id: lessonId,
  slug,
  moduleSlug: 'ki',
  title: '5. Lernablauf im Überblick & Overfitting',
  shortIntro: 'Zusammenfassung der 4+4-Schritte-Trainingsschleife und anschaulicher Nachweis von Overfitting am Heizungsbeispiel (Folien 49–54).',
  order: 5,
  content,
  exercises,
  flashcards,
}
