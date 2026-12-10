'use client';

import {
  EXPERIENCE_CATEGORIES,
  getFlattenedExperiences,
  getLocationLabel,
  type ExperienceCategory,
} from '@/lib/cv-insights';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';

export default function WorkSection() {
  const experiences = useMemo(() => getFlattenedExperiences(), []);
  const [selectedCategory, setSelectedCategory] =
    useState<ExperienceCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    experiences[0] ? { [experiences[0].id]: true } : {}
  );

  const filteredExperiences = useMemo(
    () =>
      selectedCategory === 'All'
        ? experiences
        : experiences.filter((item) =>
            item.categories.includes(selectedCategory)
          ),
    [experiences, selectedCategory]
  );

  const allExpanded =
    filteredExperiences.length > 0 &&
    filteredExperiences.every((item) => expandedIds[item.id]);

  const toggleRow = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds((prev) => {
        const next = { ...prev };
        filteredExperiences.forEach((item) => {
          delete next[item.id];
        });
        return next;
      });
    } else {
      setExpandedIds((prev) => {
        const next = { ...prev };
        filteredExperiences.forEach((item) => {
          next[item.id] = true;
        });
        return next;
      });
    }
  };

  return (
    <section id="work" className="border-t border-hairline pt-12 sm:pt-14 print:pt-6">
      {/* Section Header + Expand All Toggle */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-[13px] font-medium text-ink">Work Experience</h2>
        <button
          type="button"
          onClick={toggleAll}
          className="no-print cursor-pointer font-mono text-[11px] text-muted transition-colors hover:text-ink"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      {/* Role Perspective Filter Pills */}
      <div
        role="group"
        aria-label="Filter experience by perspective"
        className="no-print mb-7 flex flex-wrap items-center gap-1.5"
      >
        {EXPERIENCE_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                isActive
                  ? 'bg-ink text-canvas'
                  : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 2-Column Read.cv Experience Rows */}
      <div className="flex flex-col gap-6">
        {experiences.map((item) => {
          const isMatch =
            selectedCategory === 'All' ||
            item.categories.includes(selectedCategory);
          const isExpanded = Boolean(expandedIds[item.id]);
          const location = getLocationLabel(item.city, item.country);

          return (
            <article
              key={item.id}
              className={`print-break-avoid group grid-cols-1 gap-y-1 sm:grid-cols-[140px_1fr] sm:gap-x-6 print:grid print:grid-cols-[140px_1fr] print:gap-x-6 ${
                isMatch ? 'grid' : 'hidden'
              }`}
            >
              {/* Left Column: Monospace Date Range */}
              <div className="pt-[2px] font-mono text-[12px] text-muted tabular-nums">
                {item.position.startDate} — {item.position.endDate}
              </div>

              {/* Right Column: Role, Company & Expandable Details */}
              <div className="min-w-0">
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => toggleRow(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleRow(item.id);
                    }
                  }}
                  className="-mx-2.5 -my-1.5 cursor-pointer rounded-xl px-2.5 py-1.5 transition-colors hover:bg-surface/70 print:mx-0 print:my-0 print:p-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15px] leading-snug font-medium text-ink">
                        <span>{item.position.position}</span>
                        <span className="font-normal text-muted"> at </span>
                        {item.link ? (
                          <Link
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="editorial-link inline-flex items-baseline gap-0.5 font-medium text-ink"
                          >
                            <span>{item.company}</span>
                            <span
                              className="text-[11px] text-muted"
                              aria-hidden="true"
                            >
                              ↗
                            </span>
                          </Link>
                        ) : (
                          <span>{item.company}</span>
                        )}
                      </h3>
                      {location && (
                        <p className="mt-0.5 text-[13px] text-muted">
                          {location}
                        </p>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className={`no-print mt-1 shrink-0 text-muted transition-transform duration-200 group-hover:text-ink ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      <HiOutlineChevronDown className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Collapsed Single-Line Preview */}
                  {!isExpanded && (
                    <p className="no-print mt-1.5 line-clamp-1 text-[14px] text-muted/85">
                      {item.position.description}
                    </p>
                  )}

                  {/* Expanded Full Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="no-print overflow-hidden"
                      >
                        <div className="pt-2.5">
                          <p className="text-[14.5px] leading-[1.65] text-muted">
                            {item.position.description}
                          </p>

                          {item.inferredTags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {item.inferredTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Always show full verbatim copy when printing */}
                  <div className="print-only hidden pt-1.5">
                    <p className="text-[10pt] leading-relaxed text-muted">
                      {item.position.description}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
