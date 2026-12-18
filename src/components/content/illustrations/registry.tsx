import type { ComponentType } from 'react'
import { OhmsLawTriangle } from './OhmsLawTriangle'
import { SeriesParallelCircuits } from './SeriesParallelCircuits'
import { ImageSizePipeline } from './ImageSizePipeline'
import { AudioPipeline } from './AudioPipeline'
import { WirtschaftssektorenFlow } from './WirtschaftssektorenFlow'
import { MarketFormsDiagram } from './MarketFormsDiagram'
import { BusinessCycleDiagram } from './BusinessCycleDiagram'
import { VollmachtenHierarchy } from './VollmachtenHierarchy'
import { LeitungssystemeDiagrams } from './LeitungssystemeDiagrams'
import { SozialversicherungOverview } from './SozialversicherungOverview'
import { TroubleshootingProcessFlow } from './TroubleshootingProcessFlow'
import { NetworkTopologyDiagram } from './NetworkTopologyDiagram'
import { JavaSyntaxAnatomyDiagram } from './JavaSyntaxAnatomyDiagram'
import { JavaTypeConversionDiagram } from './JavaTypeConversionDiagram'
import { JavaObjectMethodDiagram } from './JavaObjectMethodDiagram'
import { JavaLoopFlowDiagram } from './JavaLoopFlowDiagram'
import { UmlUseCaseWaschmaschineDiagram } from './UmlUseCaseWaschmaschineDiagram'
import { UmlUseCaseRelationsDiagram } from './UmlUseCaseRelationsDiagram'
import { UmlActivityNotationDiagram } from './UmlActivityNotationDiagram'
import { UmlClassFeuerzeugDiagram } from './UmlClassFeuerzeugDiagram'
import { UmlClassRelationshipsDiagram } from './UmlClassRelationshipsDiagram'
import { UmlInheritanceVersicherungDiagram } from './UmlInheritanceVersicherungDiagram'
import { KiNeuronComparisonDiagram } from './KiNeuronComparisonDiagram'
import { KiFestivalNeuronDiagram } from './KiFestivalNeuronDiagram'
import { KiSlopeRoadAnalogyDiagram } from './KiSlopeRoadAnalogyDiagram'
import { KiErrorParabolaDiagram } from './KiErrorParabolaDiagram'
import { KiLearningCurveDiagram } from './KiLearningCurveDiagram'
import { KiTrainingLoopOverfittingDiagram } from './KiTrainingLoopOverfittingDiagram'

/**
 * Registry of reusable visual illustrations, keyed by the string a Topic's
 * `IllustrationBlock.component` references. Add a lesson-specific diagram by
 * dropping a new component in this folder and registering it here — no
 * changes to `LessonContent` or any page are needed.
 */
export const illustrationRegistry: Record<string, ComponentType> = {
  'ohms-law-triangle': OhmsLawTriangle,
  'series-parallel-circuits': SeriesParallelCircuits,
  'image-size-pipeline': ImageSizePipeline,
  'audio-pipeline': AudioPipeline,
  'wirtschaftssektoren-flow': WirtschaftssektorenFlow,
  'market-forms-diagram': MarketFormsDiagram,
  'business-cycle-diagram': BusinessCycleDiagram,
  'vollmachten-hierarchy': VollmachtenHierarchy,
  'leitungssysteme-diagrams': LeitungssystemeDiagrams,
  'sozialversicherung-overview': SozialversicherungOverview,
  'troubleshooting-process-flow': TroubleshootingProcessFlow,
  'network-topology-diagram': NetworkTopologyDiagram,
  'java-syntax-anatomy': JavaSyntaxAnatomyDiagram,
  'java-type-conversion': JavaTypeConversionDiagram,
  'java-object-method-call': JavaObjectMethodDiagram,
  'java-loop-flow': JavaLoopFlowDiagram,
  'uml-use-case-waschmaschine': UmlUseCaseWaschmaschineDiagram,
  'uml-use-case-relations': UmlUseCaseRelationsDiagram,
  'uml-activity-notation': UmlActivityNotationDiagram,
  'uml-class-feuerzeug': UmlClassFeuerzeugDiagram,
  'uml-class-relationships': UmlClassRelationshipsDiagram,
  'uml-inheritance-versicherung': UmlInheritanceVersicherungDiagram,
  'ki-neuron-comparison': KiNeuronComparisonDiagram,
  'ki-festival-neuron': KiFestivalNeuronDiagram,
  'ki-slope-road-analogy': KiSlopeRoadAnalogyDiagram,
  'ki-error-parabola': KiErrorParabolaDiagram,
  'ki-learning-curve': KiLearningCurveDiagram,
  'ki-training-loop-overfitting': KiTrainingLoopOverfittingDiagram,
}
