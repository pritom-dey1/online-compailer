'use client';

import React, { useRef } from 'react';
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

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Add Ctrl + Enter keyboard shortcut for executing code
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      triggerExecution();
    });

    // Auto-focus editor on load
    editor.focus();
  };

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

  return (
    <div className="relative w-full h-full bg-dark-editor flex flex-col overflow-hidden">
      {/* Editor Header / Breadcrumb */}
      <div className="h-9 bg-dark-card border-b border-dark-border px-4 flex items-center justify-between text-xs text-gray-400 select-none">
        <div className="flex items-center space-x-2">
          <span className="font-mono text-brand-400">
            main.{currentLanguage.extension}
          </span>
          <span className="text-gray-600">|</span>
          <span className="text-gray-500">Monaco Editor</span>
        </div>
        <div className="flex items-center space-x-3 text-[11px]">
          <span>UTF-8</span>
          <span>{currentLanguage.monacoLanguage.toUpperCase()}</span>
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
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Menlo', 'Consolas', monospace",
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            wordWrap: 'on',
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            cursorBlinking: 'smooth',
            smoothScrolling: true,
            padding: { top: 12, bottom: 12 },
            folding: true,
            matchBrackets: 'always',
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
          }}
          loading={
            <div className="flex items-center justify-center h-full bg-dark-editor text-gray-400 font-mono text-sm">
              Loading Monaco Editor...
            </div>
          }
        />
      </div>
    </div>
  );
};
