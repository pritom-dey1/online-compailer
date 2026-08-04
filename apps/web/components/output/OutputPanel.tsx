'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  Copy,
  Check,
  Loader2,
  FileText,
} from 'lucide-react';
import { useCompilerStore } from '@/store/useCompilerStore';

export const OutputPanel: React.FC = () => {
  const { output, stdin, setStdin, isExecuting, clearOutput } = useCompilerStore();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'output' | 'input'>('output');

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
    <div className="relative w-full h-full bg-surface-0 flex flex-col overflow-hidden">
      {/* ── Header Bar ────────────────────────────── */}
      <div
        className="h-10 bg-surface-2/50 backdrop-blur-sm px-4 flex items-center justify-between text-xs select-none"
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
        }}
        role="toolbar"
        aria-label="Output console toolbar"
      >
        {/* Left: Tab Switcher (Output | Input) + Status */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center p-0.5 rounded-lg bg-surface-3/50 border border-white/[0.04]">
            <button
              onClick={() => setActiveTab('output')}
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-md transition-all duration-150 font-medium text-2xs ${
                activeTab === 'output'
                  ? 'bg-surface-4 text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <Terminal className="w-3 h-3 text-brand-400" />
              <span>Console</span>
            </button>

            <button
              onClick={() => setActiveTab('input')}
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-md transition-all duration-150 font-medium text-2xs ${
                activeTab === 'input'
                  ? 'bg-surface-4 text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <FileText className="w-3 h-3 text-emerald-400" />
              <span>Input (stdin)</span>
              {stdin.trim() && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          </div>

          {/* Status Badge */}
          <AnimatePresence mode="wait">
            {isExecuting && (
              <motion.span
                key="executing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 text-2xs font-medium border border-brand-500/15"
              >
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Executing...</span>
              </motion.span>
            )}

            {!isExecuting && output && (
              <motion.span
                key={isSuccess ? 'success' : 'error'}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className={`flex items-center space-x-1 px-2 py-0.5 rounded-full text-2xs font-semibold border ${
                  isSuccess
                    ? 'bg-emerald-500/8 text-emerald-400 border-emerald-500/15'
                    : 'bg-rose-500/8 text-rose-400 border-rose-500/15'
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
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Timer + Actions */}
        <div className="flex items-center space-x-2">
          {output && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-1 text-text-muted text-2xs font-mono"
            >
              <Clock className="w-3 h-3 text-text-disabled" />
              <span>{output.executionTime} ms</span>
            </motion.div>
          )}

          {hasContent && (
            <>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCopy}
                aria-label="Copy output to clipboard"
                className="p-1 text-text-muted hover:text-text-secondary hover:bg-white/[0.04] rounded-lg transition-colors duration-150"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.5 }}
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.5 }}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={clearOutput}
                aria-label="Clear output console"
                className="p-1 text-text-muted hover:text-rose-400 hover:bg-white/[0.04] rounded-lg transition-colors duration-150"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </motion.button>
            </>
          )}
        </div>
      </div>

      {/* ── Content Area ────────────────────────── */}
      {activeTab === 'input' ? (
        <div className="flex-1 p-4 flex flex-col space-y-2 font-mono text-sm">
          <div className="flex items-center justify-between text-2xs font-sans text-text-muted">
            <span className="font-medium text-text-secondary uppercase tracking-wider">Custom Input (stdin)</span>
            <span className="text-text-disabled">Enter test cases / inputs for your program</span>
          </div>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            placeholder="Type standard input values here (e.g., input values for scanf, cin, input(), Scanner, etc.)..."
            className="flex-1 w-full p-3 bg-surface-2/60 border border-white/[0.06] rounded-xl text-text-primary placeholder:text-text-disabled font-mono text-sm resize-none focus:outline-none focus:border-brand-500/50 transition-colors"
          />
        </div>
      ) : (
        <div
          className="flex-1 p-5 overflow-y-auto font-mono text-sm leading-relaxed"
          role="log"
          aria-label="Program output"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
          {/* ── Executing State ──────────────── */}
          {isExecuting ? (
            <motion.div
              key="executing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full space-y-4"
            >
              {/* Pulsing rings */}
              <div className="relative">
                <div className="absolute inset-0 w-12 h-12 rounded-full bg-brand-500/10 pulse-ring" />
                <div className="absolute inset-0 w-12 h-12 rounded-full bg-brand-500/5 pulse-ring" style={{ animationDelay: '0.5s' }} />
                <Loader2 className="w-12 h-12 text-brand-500 animate-spin relative z-10" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-sans font-medium text-text-secondary">
                  Compiling and running...
                </p>
                <p className="text-2xs font-sans text-text-disabled">
                  This usually takes a few seconds
                </p>
              </div>
            </motion.div>

          /* ── Empty State ───────────────── */
          ) : !output ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center h-full text-center select-none"
            >
              <div className="w-16 h-16 rounded-2xl bg-surface-3/50 flex items-center justify-center mb-4 border border-white/[0.04]">
                <Terminal className="w-7 h-7 text-text-disabled" />
              </div>
              <p className="text-sm font-sans font-medium text-text-secondary mb-1.5">
                Run your code to see the output
              </p>
              <p className="text-xs font-sans text-text-disabled max-w-[260px] leading-relaxed">
                Click the{' '}
                <span className="text-brand-400 font-semibold">Run Code</span>{' '}
                button or press{' '}
                <kbd className="px-1.5 py-0.5 bg-surface-3 border border-white/[0.06] rounded text-text-muted text-2xs font-mono">
                  Ctrl + Enter
                </kbd>
              </p>
            </motion.div>

          /* ── Output Content ────────────── */
          ) : (
            <motion.div
              key="output"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Standard Output */}
              {output.stdout && (
                <OutputBlock
                  label="stdout"
                  color="emerald"
                  index={0}
                >
                  {output.stdout}
                </OutputBlock>
              )}

              {/* Standard Error */}
              {output.stderr && (
                <OutputBlock
                  label="stderr"
                  color="rose"
                  index={1}
                >
                  {output.stderr}
                </OutputBlock>
              )}

              {/* General Output fallback */}
              {!output.stdout && !output.stderr && output.output && (
                <OutputBlock
                  label="output"
                  color="slate"
                  index={0}
                >
                  {output.output}
                </OutputBlock>
              )}

              {/* Fatal / Service Error */}
              {output.error && !output.stderr && (
                <OutputBlock
                  label="system error"
                  color="rose"
                  index={2}
                >
                  {output.error}
                </OutputBlock>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      )}
    </div>
  );
};

/* ─── Output Block Component ──────────────────────── */
interface OutputBlockProps {
  label: string;
  color: 'emerald' | 'rose' | 'amber' | 'slate';
  index: number;
  children: React.ReactNode;
}

const colorMap = {
  emerald: {
    bg: 'rgba(16, 185, 129, 0.04)',
    border: 'rgba(16, 185, 129, 0.10)',
    accent: '#10b981',
    label: 'text-emerald-400',
    text: 'text-emerald-300/90',
  },
  rose: {
    bg: 'rgba(244, 63, 94, 0.04)',
    border: 'rgba(244, 63, 94, 0.10)',
    accent: '#f43f5e',
    label: 'text-rose-400',
    text: 'text-rose-300/90',
  },
  amber: {
    bg: 'rgba(245, 158, 11, 0.04)',
    border: 'rgba(245, 158, 11, 0.10)',
    accent: '#f59e0b',
    label: 'text-amber-400',
    text: 'text-amber-300/90',
  },
  slate: {
    bg: 'rgba(148, 163, 184, 0.03)',
    border: 'rgba(148, 163, 184, 0.08)',
    accent: '#64748b',
    label: 'text-text-muted',
    text: 'text-text-primary',
  },
};

const OutputBlock: React.FC<OutputBlockProps> = ({
  label,
  color,
  index,
  children,
}) => {
  const styles = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.08, ease: 'easeOut' }}
      className="space-y-1.5"
    >
      <div className={`text-2xs font-sans font-semibold ${styles.label} uppercase tracking-[0.12em]`}>
        {label}
      </div>
      <pre
        className={`relative p-4 rounded-xl ${styles.text} whitespace-pre-wrap break-words text-[13px] leading-relaxed overflow-x-auto`}
        style={{
          backgroundColor: styles.bg,
          border: `1px solid ${styles.border}`,
          borderLeft: `3px solid ${styles.accent}`,
        }}
      >
        {children}
      </pre>
    </motion.div>
  );
};
