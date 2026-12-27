export interface SyntaxTable {
  headers: string[];
  rows: string[][];
}

export interface SyntaxChapter {
  id: string;
  title: string;
  badge: string;
  summary: string;
  explanation: string[];
  code: string;
  output?: string;
  asciiDiagram?: string;
  table?: SyntaxTable;
  pitfalls?: string[];
}

export interface OopConceptCard {
  concept: string;
  tagline: string;
  analogy: string;
  keyRule: string;
  code: string;
}

export interface LanguageBook {
  langId: string;
  name: string;
  tagline: string;
  motto: string;
  year: number;
  paradigm: string;
  typing: string;
  fileExt: string;
  compileRunCmd: string;
  originStory: string;
  executionSummary: string;
  asciiPipeline: string;
  topicMapAscii: string;
  chapters: SyntaxChapter[];
  oopDeepDive?: OopConceptCard[];
  interviewQuestions: { q: string; a: string }[];
  miniProject: {
    title: string;
    goal: string;
    steps: string[];
    code: string;
  };
  aiPrompt: string;
}
