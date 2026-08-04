'use client';

import React from 'react';
import { Navbar } from '@/components/navbar/Navbar';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { MonacoEditor } from '@/components/editor/MonacoEditor';
import { OutputPanel } from '@/components/output/OutputPanel';

export default function CompilerPage() {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-dark-bg select-none">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Fixed Language Sidebar */}
        <Sidebar />

        {/* Editor & Output Split View */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
          {/* Editor Workspace */}
          <div className="h-full border-r border-dark-border overflow-hidden">
            <MonacoEditor />
          </div>

          {/* Console Output Workspace */}
          <div className="h-full overflow-hidden">
            <OutputPanel />
          </div>
        </main>
      </div>
    </div>
  );
}
