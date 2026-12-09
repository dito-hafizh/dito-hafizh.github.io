'use client';

import { PUBLICATIONS } from '@/data';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';

export default function PublicationSection() {
  const [expandedTitles, setExpandedTitles] = useState<Record<string, boolean>>(
    {}
  );

  const togglePublication = (title: string) => {
    setExpandedTitles((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <section
      id="publications"
      className="border-t border-hairline pt-12 sm:pt-14 print:pt-6"
    >
      <h2 className="mb-6 text-[13px] font-medium text-ink">Publications</h2>

      <div className="space-y-6">
        {PUBLICATIONS.map((publication) => {
          const isExpanded = Boolean(expandedTitles[publication.title]);

          return (
            <article
              key={publication.title}
              className="print-break-avoid group grid grid-cols-1 gap-y-1 sm:grid-cols-[140px_1fr] sm:gap-x-6 print:grid-cols-[140px_1fr] print:gap-x-6"
            >
              <div className="pt-[2px] font-mono text-[12px] text-muted tabular-nums">
                {publication.date}
              </div>

              <div className="min-w-0">
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => togglePublication(publication.title)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      togglePublication(publication.title);
                    }
                  }}
                  className="-mx-2.5 -my-1.5 cursor-pointer rounded-xl px-2.5 py-1.5 transition-colors hover:bg-surface/70 print:mx-0 print:my-0 print:p-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15px] leading-snug font-medium text-ink">
                        <Link
                          href={publication.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="editorial-link"
                        >
                          {publication.title}
                          <span
                            className="ml-1 inline-block text-[11px] text-muted"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </Link>
                      </h3>
                      <p className="mt-0.5 text-[13.5px] text-muted">
                        {publication.publisher}
                      </p>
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

                  {!isExpanded && (
                    <p className="no-print mt-1.5 line-clamp-1 text-[14px] text-muted/85">
                      {publication.description}
                    </p>
                  )}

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
                            {publication.description}
                          </p>
                          <div className="mt-2">
                            <Link
                              href={publication.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="editorial-link font-mono text-[12px] text-muted hover:text-ink"
                            >
                              Read paper ↗
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="print-only hidden pt-1.5">
                    <p className="text-[10pt] leading-relaxed text-muted">
                      {publication.description}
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
