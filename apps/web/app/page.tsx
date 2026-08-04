'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar/Navbar';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { MonacoEditor } from '@/components/editor/MonacoEditor';
import { OutputPanel } from '@/components/output/OutputPanel';

export default function CompilerPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col h-screen w-screen overflow-hidden bg-surface-1 select-none"
    >
      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Fixed Language Sidebar */}
        <Sidebar />

        {/* Editor & Output Split View */}
        <main
          className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] overflow-hidden"
          role="main"
          aria-label="Code editor and output workspace"
        >
          {/* Editor Workspace */}
          <div className="h-full overflow-hidden">
            <MonacoEditor />
          </div>

          {/* Gradient Divider (visible on lg+) */}
          <div
            className="hidden lg:block w-px"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.06) 15%, rgba(255,255,255,0.06) 85%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          {/* Console Output Workspace */}
          <div className="h-full overflow-hidden">
            <OutputPanel />
          </div>
        </main>
      </div>
    </motion.div>
  );
}
