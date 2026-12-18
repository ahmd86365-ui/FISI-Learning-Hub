import { Brain } from 'lucide-react'
import type { Module, Topic } from '../../types/content'
import { ki01NeuronGrundlagenTopic } from './lesson01NeuronGrundlagen'
import { ki02GewichteteSummeNutzwertanalyseTopic } from './lesson02GewichteteSummeNutzwertanalyse'
import { ki03SteigungAnalogieTopic } from './lesson03SteigungAnalogie'
import { ki04EinNeuronLerntTopic } from './lesson04EinNeuronLernt'
import { ki05LernablaufOverfittingTopic } from './lesson05LernablaufOverfitting'

export {
  ki01NeuronGrundlagenTopic,
  ki02GewichteteSummeNutzwertanalyseTopic,
  ki03SteigungAnalogieTopic,
  ki04EinNeuronLerntTopic,
  ki05LernablaufOverfittingTopic,
}

export const kiTopics: Topic[] = [
  ki01NeuronGrundlagenTopic,
  ki02GewichteteSummeNutzwertanalyseTopic,
  ki03SteigungAnalogieTopic,
  ki04EinNeuronLerntTopic,
  ki05LernablaufOverfittingTopic,
]

export const kiModule: Module = {
  id: 'mod-ki',
  slug: 'ki',
  subjectSlug: 'it',
  title: 'KI – Künstliche Intelligenz: Teil 1 – Mathematische Grundlagen neuronaler Netze',
  description:
    'Basierend ausschließlich auf der Präsentation „Wie funktioniert KI? – Teil 1“ (© 2026 W. Schindler): biologisches und künstliches Neuron, gewichtete Summe, Steigung, Lernprozess am Heizungsbeispiel und Overfitting sowie separater Prüfungstransfer Nutzwertanalyse (AP1).',
  icon: Brain,
  order: 7,
  topics: kiTopics,
}
