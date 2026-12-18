import { GitBranch } from 'lucide-react'
import type { Module, Topic } from '../../types/content'
import { uml01AnwendungsfallGrundlagenTopic } from './lesson01Anwendungsfalldiagramm'
import { uml02AnwendungsfallPraxisTopic } from './lesson02AnwendungsfallPraxis'
import { uml03AktivitaetsdiagrammTopic } from './lesson03Aktivitaetsdiagramm'
import { uml04KlassendiagrammGrundlagenTopic } from './lesson04KlassendiagrammGrundlagen'
import { uml05KlassenbeziehungenTopic } from './lesson05Klassenbeziehungen'

export {
  uml01AnwendungsfallGrundlagenTopic,
  uml02AnwendungsfallPraxisTopic,
  uml03AktivitaetsdiagrammTopic,
  uml04KlassendiagrammGrundlagenTopic,
  uml05KlassenbeziehungenTopic,
}

export const umlTopics: Topic[] = [
  uml01AnwendungsfallGrundlagenTopic,
  uml02AnwendungsfallPraxisTopic,
  uml03AktivitaetsdiagrammTopic,
  uml04KlassendiagrammGrundlagenTopic,
  uml05KlassenbeziehungenTopic,
]

export const umlModule: Module = {
  id: 'mod-uml',
  slug: 'uml',
  subjectSlug: 'it',
  title: 'UML – Modellierung',
  description:
    'Unified Modeling Language aus der IHK-Ausbildung: Anwendungsfalldiagramme, Aktivitätsdiagramme sowie Klassendiagramme mit Assoziationen, Aggregation, Komposition und Vererbung.',
  icon: GitBranch,
  order: 6,
  topics: umlTopics,
}
