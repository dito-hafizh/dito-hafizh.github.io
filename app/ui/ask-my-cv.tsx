'use client';

import { getAskCvPrompts, type AskCvPrompt } from '@/lib/cv-insights';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { HiOutlineSparkles, HiOutlineX } from 'react-icons/hi';

export default function AskMyCv() {
  const prompts = useMemo(() => getAskCvPrompts(), []);
  const [activePrompt, setActivePrompt] = useState<AskCvPrompt | null>(null);
  const [displayedLength, setDisplayedLength] = useState(0);

  useEffect(() => {
    if (!activePrompt) return;

    const totalLength = activePrompt.answer.length;
    if (displayedLength >= totalLength) return;

    const timer = window.setTimeout(() => {
      setDisplayedLength((prev) => Math.min(prev + 3, totalLength));
    }, 16);

    return () => window.clearTimeout(timer);
  }, [activePrompt, displayedLength]);

  const handleSelectPrompt = (prompt: AskCvPrompt) => {
    if (activePrompt?.id === prompt.id) {
      setActivePrompt(null);
      setDisplayedLength(0);
      return;
    }
    setActivePrompt(prompt);
    setDisplayedLength(0);
  };

  const isStreaming =
    activePrompt !== null && displayedLength < activePrompt.answer.length;

  return (
    <div className="no-print mt-5 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 pr-1 font-mono text-[11px] text-muted">
          <HiOutlineSparkles className="h-3.5 w-3.5" />
          Ask CV
        </span>
        {prompts.map((prompt) => {
          const isActive = activePrompt?.id === prompt.id;
          return (
            <button
              key={prompt.id}
              type="button"
              onClick={() => handleSelectPrompt(prompt)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] leading-none font-medium transition-colors ${
                isActive
                  ? 'border border-ink bg-ink text-canvas'
                  : 'border border-transparent bg-surface text-ink hover:bg-surface-hover'
              }`}
            >
              {prompt.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activePrompt && (
          <motion.div
            key={activePrompt.id}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="rounded-2xl border border-hairline bg-surface/80 px-4 py-3.5"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-muted">
                {activePrompt.label}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActivePrompt(null);
                  setDisplayedLength(0);
                }}
                aria-label="Close answer"
                className="cursor-pointer rounded-full p-0.5 text-muted transition-colors hover:bg-surface-hover hover:text-ink"
              >
                <HiOutlineX className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[14px] leading-[1.65] text-ink">
              {activePrompt.answer.slice(0, displayedLength)}
              {isStreaming && (
                <span className="streaming-cursor" aria-hidden="true" />
              )}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
