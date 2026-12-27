import type { TopicSpec } from '../../types/topicTemplate';
import { JAVA_ARRAYS_TOPIC } from './javaArrays';

/**
 * Registry of nodes migrated to the canonical 14-section Topic Template (Section 7).
 * Phase 4 starts with one flagship topic: Java Arrays (`dsa-array`).
 */
export const TOPIC_SPECS: Record<string, TopicSpec> = {
  'dsa-array': JAVA_ARRAYS_TOPIC,
};
