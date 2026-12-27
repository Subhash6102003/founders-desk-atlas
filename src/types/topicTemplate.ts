export interface TopicCodeLine {
  line: number;
  code: string;
  explanation: string;
}

export interface TopicMemorySegment {
  label: string;
  bytesLabel: string;
  range: string;
  role: string;
  accent: 'header' | 'length' | 'payload' | 'ref';
}

export interface TopicBinaryRow {
  index: string;
  addressSim: string;
  decimal: string;
  hex: string;
  bits32: string;
  note: string;
}

export interface TopicComparisonRow {
  option: string;
  sizeBehavior: string;
  randomAccess: string;
  memoryNote: string;
  bestWhen: string;
  avoidWhen: string;
}

export interface TopicMistake {
  title: string;
  wrong: string;
  fix: string;
  whyItFails: string;
}

export interface TopicTierItem {
  level: 'Basics' | 'Intermediate' | 'Advanced';
  summary: string;
  points: string[];
}

export interface TopicPracticeItem {
  level: 'Easy' | 'Medium' | 'Hard';
  title: string;
  prompt: string;
  hint: string;
}

export interface TopicQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicSource {
  title: string;
  url: string;
  kind: 'Spec' | 'Docs' | 'Guide';
  note: string;
}

export interface TopicSpec {
  nodeId: string;
  /** Section 1: exactly two sentences. */
  whatItIs: [string, string];
  /** Section 2 */
  whyItExists: string;
  whatBrokeBefore: string;
  /** Section 4 label + which reusable walkthrough to mount */
  visualKind: 'array-memory';
  /** Section 5 */
  howItWorksInside: {
    heading: string;
    detail: string;
  }[];
  /** Section 6 */
  code: {
    filename: string;
    language: string;
    runCommand: string;
    lines: TopicCodeLine[];
    expectedOutput: string;
    outputVerified: boolean;
    outputStatusNote: string;
  };
  /** Section 7 */
  memoryAndBinary: {
    layoutNote: string;
    stackRef: string;
    segments: TopicMemorySegment[];
    binaryNote: string;
    binaryRows: TopicBinaryRow[];
  };
  /** Section 8 */
  databaseStorage: {
    summary: string;
    sqlExample: string;
    sqlVerifiedNote: string;
    whenArrayColumn: string[];
    whenNormalizedTable: string[];
  };
  /** Section 9 */
  tradeOffs: TopicComparisonRow[];
  /** Section 10 */
  commonMistakes: TopicMistake[];
  /** Section 11 */
  progression: TopicTierItem[];
  /** Section 12 */
  practice: TopicPracticeItem[];
  quiz: TopicQuizQuestion[];
  /** Section 13: explicit path-order neighbors (falls back to global order if omitted) */
  prevNodeId?: string;
  nextNodeId?: string;
  /** Section 14 */
  sources: TopicSource[];
  lastReviewed: string;
}
