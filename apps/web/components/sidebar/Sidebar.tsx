'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Github, Info, ChevronRight } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '@shared/constants/languages';
import { useCompilerStore } from '@/store/useCompilerStore';
import { LanguageConfig } from '@shared/types/compiler';

export const Sidebar: React.FC = () => {
  const { currentLanguage, setLanguage } = useCompilerStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <aside
      className="w-18 bg-surface-2/80 backdrop-blur-xl flex flex-col items-center py-4 z-10 select-none relative"
      style={{
        borderRight: '1px solid rgba(255, 255, 255, 0.04)',
      }}
      role="navigation"
      aria-label="Language selector"
    >
      {/* Language Label */}
      <div className="text-2xs font-semibold text-text-muted tracking-[0.15em] uppercase mb-3">
        Lang
      </div>

      {/* Language List */}
      <div className="flex flex-col items-center space-y-1.5 w-full px-2 flex-1">
        {SUPPORTED_LANGUAGES.map((lang: LanguageConfig) => {
          const isSelected = currentLanguage.id === lang.id;
          const isHovered = hoveredId === lang.id;

          return (
            <div key={lang.id} className="relative w-full flex justify-center">
              <motion.button
                onClick={() => setLanguage(lang)}
                onMouseEnter={() => setHoveredId(lang.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label={`Switch to ${lang.name} v${lang.version}`}
                aria-current={isSelected ? 'true' : undefined}
                className={`
                  relative flex flex-col items-center justify-center
                  w-12 h-12 rounded-2xl
                  transition-all duration-200 ease-out
                  ${isSelected
                    ? 'bg-brand-500/12 shadow-glow-blue'
                    : 'hover:bg-white/[0.04]'
                  }
                `}
                style={{
                  border: isSelected
                    ? '1px solid rgba(59, 130, 246, 0.25)'
                    : '1px solid transparent',
                }}
              >
                {/* Active Indicator Pill */}
                {isSelected && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="absolute -left-2 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}

                {/* Language Icon Badge */}
                <div
                  className={`
                    w-8 h-8 rounded-xl flex items-center justify-center
                    font-bold text-[11px] font-mono
                    transition-all duration-200
                  `}
                  style={{
                    backgroundColor: isSelected
                      ? lang.color
                      : 'rgba(255, 255, 255, 0.05)',
                    color: isSelected ? '#ffffff' : 'rgba(148, 163, 184, 0.7)',
                    boxShadow: isSelected
                      ? `0 2px 8px ${lang.color}40`
                      : 'none',
                  }}
                >
                  {lang.icon}
                </div>
              </motion.button>

              {/* Tooltip */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: -6, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -4, scale: 0.97 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute left-[72px] top-1/2 -translate-y-1/2 z-50 tooltip-arrow"
                  >
                    <div className="px-3 py-1.5 bg-surface-4 border border-white/[0.08] rounded-lg shadow-elevated whitespace-nowrap flex items-center space-x-2">
                      <span className="font-semibold text-xs text-text-primary">
                        {lang.name}
                      </span>
                      <span className="text-2xs font-mono text-text-muted">
                        v{lang.version}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div
        className="w-8 my-3"
        style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
        }}
        aria-hidden="true"
      />

      {/* Bottom Actions */}
      <div className="flex flex-col items-center space-y-1 px-2">
        <SidebarIconButton
          icon={<Settings className="w-4 h-4" />}
          label="Settings"
        />
        <SidebarIconButton
          icon={<Info className="w-4 h-4" />}
          label="About"
        />
        <SidebarIconButton
          icon={<Github className="w-4 h-4" />}
          label="GitHub"
        />
      </div>
    </aside>
  );
};

/* ─── Sidebar Icon Button ──────────────────────────── */
interface SidebarIconButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const SidebarIconButton: React.FC<SidebarIconButtonProps> = ({
  icon,
  label,
  onClick,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative">
      <motion.button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={onClick}
        aria-label={label}
        className="w-9 h-9 rounded-xl flex items-center justify-center text-text-muted hover:text-text-secondary hover:bg-white/[0.04] transition-colors duration-150"
      >
        {icon}
      </motion.button>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -2 }}
            transition={{ duration: 0.12 }}
            className="absolute left-12 top-1/2 -translate-y-1/2 z-50"
          >
            <div className="px-2.5 py-1 bg-surface-4 border border-white/[0.08] rounded-md shadow-elevated text-2xs font-medium text-text-secondary whitespace-nowrap">
              {label}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
