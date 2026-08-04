'use client';

import React, { useState } from 'react';
import { Terminal, Clock, CheckCircle2, AlertTriangle, Trash2, Copy, Check, Loader2 } from 'lucide-react';
import { useCompilerStore } from '@/store/useCompilerStore';

export const OutputPanel: React.FC = () => {
  const { output, isExecuting, clearOutput } = useCompilerStore();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'output' | 'raw'>('output');

  const handleCopy = () => {
    if (!output) return;
    const content = output.output || output.stdout || output.stderr || '';
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasContent = output && (output.stdout || output.stderr || output.output || output.error);
  const isSuccess = output?.success ?? false;

  return (
    <div className="relative w-full h-full bg-dark-console flex flex-col border-l border-dark-border overflow-hidden">
      {/* Header Bar */}
      <div className="h-9 bg-dark-card border-b border-dark-border px-4 flex items-center justify-between text-xs select-none">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 font-semibold text-gray-300">
            <Terminal className="w-4 h-4 text-brand-400" />
            <span>Output Console</span>
          </div>

          {/* Status Badge */}
          {isExecuting && (
            <span className="flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-400 text-[11px] border border-brand-500/30">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Executing...</span>
            </span>
          )}

          {!isExecuting && output && (
            <span
              className={`flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                isSuccess
                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
              }`}
            >
              {isSuccess ? (
                <>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Success</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3 h-3" />
                  <span>Error</span>
                </>
              )}
            </span>
          )}
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center space-x-3">
          {output && (
            <div className="flex items-center space-x-1 text-gray-400 text-[11px] font-mono">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              <span>{output.executionTime} ms</span>
            </div>
          )}

          {hasContent && (
            <button
              onClick={handleCopy}
              title="Copy output to clipboard"
              className="p-1 text-gray-400 hover:text-white hover:bg-dark-sidebar rounded transition-colors"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {hasContent && (
            <button
              onClick={clearOutput}
              title="Clear output console"
              className="p-1 text-gray-400 hover:text-rose-400 hover:bg-dark-sidebar rounded transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Output Content Area */}
      <div className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed text-gray-200">
        {isExecuting ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3 text-gray-400">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
            <p className="text-xs font-sans">Compiling and running program...</p>
          </div>
        ) : !output ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-2 text-gray-500 select-none">
            <Terminal className="w-10 h-10 stroke-1 text-gray-600 mb-1" />
            <p className="text-sm font-medium text-gray-400">No output generated yet</p>
            <p className="text-xs max-w-xs text-gray-500">
              Click the <span className="text-brand-400 font-semibold">Run Code</span> button or press <kbd className="px-1.5 py-0.5 bg-dark-card border border-dark-border rounded text-gray-300">Ctrl + Enter</kbd> to execute your code.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Standard Output */}
            {output.stdout && (
              <div className="space-y-1">
                <div className="text-[11px] font-sans font-semibold text-emerald-400 uppercase tracking-wider">
                  Standard Output (stdout)
                </div>
                <pre className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 whitespace-pre-wrap break-words">
                  {output.stdout}
                </pre>
              </div>
            )}

            {/* Standard Error / Compilation Errors */}
            {output.stderr && (
              <div className="space-y-1">
                <div className="text-[11px] font-sans font-semibold text-rose-400 uppercase tracking-wider">
                  Errors / Standard Error (stderr)
                </div>
                <pre className="p-3 rounded-lg bg-rose-950/25 border border-rose-500/30 text-rose-300 whitespace-pre-wrap break-words">
                  {output.stderr}
                </pre>
              </div>
            )}

            {/* General Output fallback if neither stdout nor stderr are separate */}
            {!output.stdout && !output.stderr && output.output && (
              <div className="space-y-1">
                <div className="text-[11px] font-sans font-semibold text-gray-400 uppercase tracking-wider">
                  Output Result
                </div>
                <pre className="p-3 rounded-lg bg-dark-card border border-dark-border text-gray-200 whitespace-pre-wrap break-words">
                  {output.output}
                </pre>
              </div>
            )}

            {/* Fatal / Service Error */}
            {output.error && !output.stderr && (
              <div className="space-y-1">
                <div className="text-[11px] font-sans font-semibold text-rose-400 uppercase tracking-wider">
                  System Exception
                </div>
                <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-200">
                  {output.error}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
