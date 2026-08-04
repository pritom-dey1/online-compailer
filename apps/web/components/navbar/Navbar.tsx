'use client';

import React from 'react';
import { Play, RotateCcw, Trash2, Code2, Moon, Sparkles } from 'lucide-react';
import { useCompilerStore } from '@/store/useCompilerStore';
import { executeCode } from '@/services/api';

export const Navbar: React.FC = () => {
  const {
    currentLanguage,
    getCurrentCode,
    isExecuting,
    setIsExecuting,
    setOutput,
    clearOutput,
    resetCode,
  } = useCompilerStore();

  const handleRunCode = async () => {
    if (isExecuting) return;

    setIsExecuting(true);
    const codeToRun = getCurrentCode();

    try {
      const response = await executeCode({
        language: currentLanguage.jdoodleLanguage,
        version: currentLanguage.version,
        code: codeToRun,
      });

      setOutput(response);
    } catch (error: any) {
      setOutput({
        success: false,
        stdout: '',
        stderr: error.message || 'An error occurred while executing code.',
        output: error.message || 'Execution error.',
        executionTime: 0,
        error: 'Execution Error',
      });
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <header className="h-16 bg-dark-sidebar border-b border-dark-border px-4 flex items-center justify-between select-none z-20">
      {/* Left: Logo & Title */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg brand-glow">
          <Code2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-bold text-lg text-white tracking-wide">Compilify</h1>
            <span className="text-[10px] uppercase font-semibold tracking-widest bg-brand-500/20 text-brand-400 border border-brand-500/30 px-2 py-0.5 rounded-full">
              IDE V1
            </span>
          </div>
          <p className="text-xs text-gray-400">Programiz-Inspired Execution Engine</p>
        </div>
      </div>

      {/* Center: Current Language Indicator */}
      <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-dark-card border border-dark-border">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: currentLanguage.color }}
        />
        <span className="text-sm font-medium text-gray-200">
          {currentLanguage.name}
        </span>
        <span className="text-xs text-gray-400 font-mono">
          v{currentLanguage.version}
        </span>
      </div>

      {/* Right: Actions (Run, Clear, Reset, Theme) */}
      <div className="flex items-center space-x-3">
        {/* Reset Starter Code */}
        <button
          onClick={resetCode}
          title="Reset starter code"
          className="p-2 text-gray-400 hover:text-white hover:bg-dark-card rounded-lg transition-colors border border-transparent hover:border-dark-border"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Clear Console Output */}
        <button
          onClick={clearOutput}
          title="Clear console output"
          className="p-2 text-gray-400 hover:text-white hover:bg-dark-card rounded-lg transition-colors border border-transparent hover:border-dark-border"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        {/* Theme Toggle (Placeholder) */}
        <div className="p-2 text-gray-400 hover:text-white hover:bg-dark-card rounded-lg border border-transparent cursor-pointer">
          <Moon className="w-4 h-4 text-brand-400" />
        </div>

        {/* Run Button */}
        <button
          onClick={handleRunCode}
          disabled={isExecuting}
          className={`flex items-center space-x-2 px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-md ${
            isExecuting
              ? 'bg-brand-700 opacity-75 cursor-not-allowed text-white'
              : 'bg-brand-500 hover:bg-brand-600 text-white brand-glow active:scale-95'
          }`}
        >
          {isExecuting ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Running...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Run Code</span>
              <kbd className="hidden sm:inline-block ml-1.5 px-1.5 py-0.5 text-[10px] font-mono bg-brand-700/60 rounded text-brand-100 border border-brand-400/30">
                Ctrl + Enter
              </kbd>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
