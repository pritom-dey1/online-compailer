'use client';

import React from 'react';
import { SUPPORTED_LANGUAGES } from '@shared/constants/languages';
import { useCompilerStore } from '@/store/useCompilerStore';
import { LanguageConfig } from '@shared/types/compiler';

export const Sidebar: React.FC = () => {
  const { currentLanguage, setLanguage } = useCompilerStore();

  return (
    <aside className="w-16 bg-dark-sidebar border-r border-dark-border flex flex-col items-center py-4 space-y-3 z-10 select-none">
      <div className="text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1">
        Langs
      </div>

      <div className="flex flex-col space-y-2.5 w-full px-2">
        {SUPPORTED_LANGUAGES.map((lang: LanguageConfig) => {
          const isSelected = currentLanguage.id === lang.id;

          return (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang)}
              title={`${lang.name} (v${lang.version})`}
              className={`group relative flex flex-col items-center justify-center p-2.5 rounded-xl transition-all duration-200 ${
                isSelected
                  ? 'bg-brand-500/15 border border-brand-500/40 text-white shadow-md'
                  : 'hover:bg-dark-card text-gray-400 hover:text-gray-200 border border-transparent'
              }`}
            >
              {/* Active Indicator Pillar */}
              {isSelected && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-500 rounded-r-full" />
              )}

              {/* Language Icon / Badge */}
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs font-mono transition-transform duration-200 group-hover:scale-105"
                style={{
                  backgroundColor: isSelected ? lang.color : 'rgba(255, 255, 255, 0.05)',
                  color: isSelected ? '#ffffff' : lang.color,
                }}
              >
                {lang.icon}
              </div>

              {/* Tooltip on Hover */}
              <div className="absolute left-16 px-2.5 py-1 bg-dark-card border border-dark-border text-white text-xs rounded-md shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-50">
                <span className="font-semibold">{lang.name}</span>
                <span className="text-gray-400 ml-1.5 font-mono text-[10px]">
                  v{lang.version}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
