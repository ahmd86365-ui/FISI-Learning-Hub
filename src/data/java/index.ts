import type { Topic } from '../../types/content'
import { compilerInterpreterTopic } from './lesson01CompilerInterpreter'

export { compilerInterpreterTopic } from './lesson01CompilerInterpreter'

/**
 * Java module topics — registered sequentially.
 */
export const javaTopics: Topic[] = [
  compilerInterpreterTopic
]
