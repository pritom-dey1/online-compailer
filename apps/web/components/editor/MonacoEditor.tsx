'use client';

import React, { useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCode2, Loader2 } from 'lucide-react';
import Editor, { OnMount } from '@monaco-editor/react';
import { useCompilerStore } from '@/store/useCompilerStore';
import { executeCode } from '@/services/api';

export const MonacoEditor: React.FC = () => {
  const {
    currentLanguage,
    getCurrentCode,
    setCode,
    isExecuting,
    setIsExecuting,
    setOutput,
    theme,
  } = useCompilerStore();

  const editorRef = useRef<any>(null);

  const handleEditorDidMount: OnMount = useCallback((editor, monaco) => {
    editorRef.current = editor;

    // Add Ctrl + Enter keyboard shortcut for executing code
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      triggerExecution();
    });

    // Auto-focus editor on load
    editor.focus();
  }, []);

  const triggerExecution = async () => {
    const state = useCompilerStore.getState();
    if (state.isExecuting) return;

    state.setIsExecuting(true);
    const codeToRun = state.getCurrentCode();

    try {
      const response = await executeCode({
        language: state.currentLanguage.jdoodleLanguage,
        version: state.currentLanguage.version,
        code: codeToRun,
      });

      state.setOutput(response);
    } catch (error: any) {
      state.setOutput({
        success: false,
        stdout: '',
        stderr: error.message || 'Error running code via shortcut.',
        output: error.message || 'Error running code.',
        executionTime: 0,
        error: 'Execution Error',
      });
    } finally {
      state.setIsExecuting(false);
    }
  };

  const activeCode = getCurrentCode();

  const editorOptions = useMemo(() => ({
    fontSize: 14,
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Menlo', 'Consolas', monospace",
    fontLigatures: true,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 4,
    insertSpaces: true,
    wordWrap: 'on' as const,
    lineNumbers: 'on' as const,
    renderLineHighlight: 'all' as const,
    cursorBlinking: 'smooth' as const,
    smoothScrolling: true,
    padding: { top: 16, bottom: 16 },
    folding: true,
    matchBrackets: 'always' as const,
    quickSuggestions: true,
    suggestOnTriggerCharacters: true,
    lineNumbersMinChars: 3,
    glyphMargin: false,
    renderWhitespace: 'none' as const,
    overviewRulerBorder: false,
    hideCursorInOverviewRuler: true,
    scrollbar: {
      vertical: 'auto' as const,
      horizontal: 'auto' as const,
      verticalScrollbarSize: 5,
      horizontalScrollbarSize: 5,
      useShadows: false,
    },
  }), []);

  return (
    <div className="relative w-full h-full bg-dark-editor flex flex-col overflow-hidden">
      {/* Editor Header / Breadcrumb */}
      <div
        className="h-10 bg-surface-2/50 backdrop-blur-sm px-4 flex items-center justify-between text-xs select-none"
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
        }}
        role="toolbar"
        aria-label="Editor toolbar"
      >
        <div className="flex items-center space-x-2.5">
          <FileCode2 className="w-3.5 h-3.5 text-text-muted" />
          <AnimatePresence mode="wait">
            <motion.span
              key={currentLanguage.id}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="font-mono text-brand-400 font-medium"
            >
              main.{currentLanguage.extension}
            </motion.span>
          </AnimatePresence>
          <span className="text-text-disabled">·</span>
          <span className="text-text-disabled text-2xs">Monaco Editor</span>
        </div>

        <div className="flex items-center space-x-3 text-2xs text-text-muted">
          <span className="px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.04]">
            UTF-8
          </span>
          <span className="px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.04]">
            {currentLanguage.monacoLanguage.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Editor Main */}
      <div className="flex-1 w-full h-full relative">
        <Editor
          height="100%"
          language={currentLanguage.monacoLanguage}
          value={activeCode}
          theme={theme}
          onChange={(value) => setCode(value || '')}
          onMount={handleEditorDidMount}
          options={editorOptions}
          loading={
            <div className="flex flex-col items-center justify-center h-full bg-dark-editor text-text-muted space-y-3">
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Loader2 className="w-6 h-6 animate-spin text-brand-500" />
              </motion.div>
              <span className="text-xs font-mono text-text-disabled">
                Initializing editor...
              </span>
            </div>
          }
        />
      </div>
    </div>
  );
};
