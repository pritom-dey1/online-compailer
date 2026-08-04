'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  RotateCcw,
  Trash2,
  Code2,
  Moon,
  Loader2,
} from 'lucide-react';
import { useCompilerStore } from '@/store/useCompilerStore';
import { executeCode } from '@/services/api';

export const Navbar: React.FC = () => {
  const {
    currentLanguage,
    getCurrentCode,
    stdin,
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
        stdin: stdin,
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
    <header
      className="h-14 glass-strong px-5 flex items-center justify-between select-none z-20 relative"
      style={{
        borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
      }}
      role="banner"
    >
      {/* ── Left: Logo & Title ─────────────────────── */}
      <div className="flex items-center space-x-3">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center justify-center cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="BSPI Computer Club Logo" className="h-14 w-auto object-contain drop-shadow-md" />
        </motion.div>

        {/* Title & Version */}
        <div className="flex items-center space-x-2.5">
          <h1 className="font-bold text-base text-text-primary tracking-tight">
            BSPI CodeLab
          </h1>
          <span className="text-2xs font-semibold tracking-wider uppercase bg-brand-500/10 text-brand-400 border border-brand-500/15 px-2 py-0.5 rounded-full">
            IDE v1.0
          </span>
        </div>
      </div>

      {/* ── Center: Language Chip ──────────────────── */}
      <motion.div
        key={currentLanguage.id}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="hidden md:flex items-center space-x-2.5 px-3.5 py-1.5 rounded-xl bg-surface-3/60 border border-white/[0.06] hover:border-white/[0.10] transition-colors duration-150"
        aria-label={`Current language: ${currentLanguage.name}`}
      >
        <span
          className="w-2 h-2 rounded-full ring-2 ring-offset-1 ring-offset-surface-3"
          style={{
            backgroundColor: currentLanguage.color,
            boxShadow: `0 0 6px ${currentLanguage.color}50`,
          }}
          aria-hidden="true"
        />
        <span className="text-sm font-medium text-text-primary">
          {currentLanguage.name}
        </span>
        <span className="text-2xs text-text-muted font-mono">
          v{currentLanguage.version}
        </span>
      </motion.div>

      {/* ── Right: Actions ─────────────────────────── */}
      <div className="flex items-center space-x-1.5">
        {/* Reset Code */}
        <NavIconButton
          onClick={resetCode}
          label="Reset starter code"
          icon={<RotateCcw className="w-4 h-4" />}
        />

        {/* Clear Output */}
        <NavIconButton
          onClick={clearOutput}
          label="Clear console output"
          icon={<Trash2 className="w-4 h-4" />}
        />

        {/* Theme Toggle */}
        <NavIconButton
          label="Toggle theme"
          icon={<Moon className="w-4 h-4 text-brand-400" />}
        />

        {/* Separator */}
        <div
          className="h-5 mx-1.5"
          style={{
            width: '1px',
            background: 'rgba(255, 255, 255, 0.06)',
          }}
          aria-hidden="true"
        />

        {/* ── Run Button (Primary CTA) ──────────── */}
        <motion.button
          onClick={handleRunCode}
          disabled={isExecuting}
          whileHover={!isExecuting ? { scale: 1.03 } : {}}
          whileTap={!isExecuting ? { scale: 0.97 } : {}}
          aria-label={isExecuting ? 'Code is running' : 'Run code (Ctrl+Enter)'}
          className={`
            relative flex items-center space-x-2 px-5 py-2 rounded-xl
            font-semibold text-sm transition-all duration-200
            overflow-hidden
            ${isExecuting
              ? 'bg-brand-600/60 cursor-not-allowed text-white/70'
              : 'bg-gradient-to-r from-brand-600 to-brand-500 text-white brand-glow hover:brand-glow-lg active:shadow-none'
            }
          `}
        >
          {/* Shimmer overlay when executing */}
          {isExecuting && (
            <div
              className="absolute inset-0 shimmer"
              aria-hidden="true"
            />
          )}

          <AnimatePresence mode="wait" initial={false}>
            {isExecuting ? (
              <motion.div
                key="executing"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center space-x-2 relative z-10"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Running...</span>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center space-x-2 relative z-10"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Run Code</span>
                <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 text-2xs font-mono bg-white/10 rounded-md text-white/70 border border-white/[0.08]">
                  ⌃↵
                </kbd>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  );
};

/* ─── Nav Icon Button ──────────────────────────────── */
interface NavIconButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const NavIconButton: React.FC<NavIconButtonProps> = ({
  icon,
  label,
  onClick,
}) => (
  <motion.button
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.92 }}
    onClick={onClick}
    title={label}
    aria-label={label}
    className="p-2 text-text-muted hover:text-text-secondary hover:bg-white/[0.04] rounded-xl transition-colors duration-150"
  >
    {icon}
  </motion.button>
);
