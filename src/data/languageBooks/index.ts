import type { LanguageBook } from '../../types/languageBook';

/** Lazy-loaded per-group book loader so all 37 full textbooks split cleanly into separate Vite chunks! */
export async function loadLanguageBook(langId: string): Promise<LanguageBook | null> {
  if (langId === 'java') {
    const mod = await import('./javaBook');
    return mod.JAVA_BOOK;
  }
  if (['c', 'cpp', 'rust', 'zig', 'assembly'].includes(langId)) {
    const mod = await import('./systemsBooks');
    return mod.SYSTEMS_BOOKS[langId] ?? null;
  }
  if (['go', 'csharp', 'kotlin', 'swift', 'dart', 'scala', 'elixir', 'solidity', 'php'].includes(langId)) {
    const mod = await import('./backendMobileBooks');
    return mod.BACKEND_MOBILE_BOOKS[langId] ?? null;
  }
  if (['python', 'javascript', 'typescript', 'sql', 'ruby', 'r', 'julia', 'lua', 'bash', 'matlab'].includes(langId)) {
    const mod = await import('./webDataBooks');
    return mod.WEB_DATA_BOOKS[langId] ?? null;
  }
  const mod = await import('./functionalHistoricBooks');
  return mod.FUNCTIONAL_HISTORIC_BOOKS[langId] ?? null;
}

export const LANGUAGE_BOOK_META: Record<string, { chaptersCount: number; badge: string }> = {
  java: { chaptersCount: 11, badge: 'Full Textbook + 6 OOP' },
  c: { chaptersCount: 4, badge: 'Pointers & Heap' },
  cpp: { chaptersCount: 3, badge: 'RAII + OOP + STL' },
  rust: { chaptersCount: 3, badge: 'Ownership + Traits' },
  go: { chaptersCount: 3, badge: 'Goroutines + Interfaces' },
  python: { chaptersCount: 2, badge: 'Core + Traps + OOP' },
  javascript: { chaptersCount: 2, badge: 'Closures + Event Loop' },
};
