import { create } from 'zustand';
import { LanguageConfig, ExecuteResponse } from '@shared/types/compiler';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '@shared/constants/languages';

interface CompilerStore {
  // State
  currentLanguage: LanguageConfig;
  codeMap: Record<string, string>; // Language ID -> Code string
  output: ExecuteResponse | null;
  stdin: string;
  isExecuting: boolean;
  theme: 'vs-dark' | 'light';

  // Computed / Getter
  getCurrentCode: () => string;

  // Actions
  setLanguage: (language: LanguageConfig) => void;
  setCode: (code: string) => void;
  setStdin: (stdin: string) => void;
  setOutput: (output: ExecuteResponse | null) => void;
  setIsExecuting: (isExecuting: boolean) => void;
  clearOutput: () => void;
  resetCode: () => void;
  setTheme: (theme: 'vs-dark' | 'light') => void;
}

// Initial starter code map for all supported languages
const initialCodeMap = SUPPORTED_LANGUAGES.reduce((acc, lang) => {
  acc[lang.id] = lang.starterCode;
  return acc;
}, {} as Record<string, string>);

export const useCompilerStore = create<CompilerStore>((set, get) => ({
  currentLanguage: DEFAULT_LANGUAGE,
  codeMap: initialCodeMap,
  output: null,
  stdin: '',
  isExecuting: false,
  theme: 'vs-dark',

  getCurrentCode: () => {
    const { currentLanguage, codeMap } = get();
    return codeMap[currentLanguage.id] ?? currentLanguage.starterCode;
  },

  setLanguage: (language: LanguageConfig) => {
    set((state) => {
      // Ensure code map has an entry for the language
      const existingCode = state.codeMap[language.id];
      const updatedMap = {
        ...state.codeMap,
        [language.id]: existingCode !== undefined ? existingCode : language.starterCode,
      };

      return {
        currentLanguage: language,
        codeMap: updatedMap,
      };
    });
  },

  setCode: (code: string) => {
    set((state) => ({
      codeMap: {
        ...state.codeMap,
        [state.currentLanguage.id]: code,
      },
    }));
  },

  setStdin: (stdin: string) => {
    set({ stdin });
  },

  setOutput: (output: ExecuteResponse | null) => {
    set({ output });
  },

  setIsExecuting: (isExecuting: boolean) => {
    set({ isExecuting });
  },

  clearOutput: () => {
    set({ output: null });
  },

  resetCode: () => {
    set((state) => ({
      codeMap: {
        ...state.codeMap,
        [state.currentLanguage.id]: state.currentLanguage.starterCode,
      },
    }));
  },

  setTheme: (theme: 'vs-dark' | 'light') => {
    set({ theme });
  },
}));
