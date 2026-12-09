'use client';

import { PROJECTS } from '@/data';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';

function formatHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export default function ProjectSection() {
  const [expandedNames, setExpandedNames] = useState<Record<string, boolean>>(
    () => (PROJECTS[0] ? { [PROJECTS[0].name]: true } : {})
  );

  const toggleProject = (name: string) => {
    setExpandedNames((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <section
      id="projects"
      className="border-t border-hairline pt-12 sm:pt-14 print:pt-6"
    >
      <h2 className="mb-6 text-[13px] font-medium text-ink">Projects</h2>

      <div className="space-y-6">
        {PROJECTS.map((project) => {
          const isExpanded = Boolean(expandedNames[project.name]);

          return (
            <article
              key={project.name}
              className="print-break-avoid group grid grid-cols-1 gap-y-1.5 sm:grid-cols-[140px_1fr] sm:gap-x-6 print:grid-cols-[140px_1fr] print:gap-x-6"
            >
              {/* Left Column (140px): Project Logo + Primary Stack Monospace Label */}
              <div className="flex items-center gap-2 self-start pt-[2px]">
                {project.logo && (
                  <Image
                    src={project.logo}
                    alt={`${project.name} logo`}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] rounded-[4px] border border-hairline object-contain p-[1px]"
                  />
                )}
                <span className="font-mono text-[12px] text-muted">
                  {project.stacks[0] ?? 'Project'}
                </span>
              </div>

              {/* Right Column: Name, Tech Pills & Expandable Details */}
              <div className="min-w-0">
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => toggleProject(project.name)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleProject(project.name);
                    }
                  }}
                  className="-mx-2.5 -my-1.5 cursor-pointer rounded-xl px-2.5 py-1.5 transition-colors hover:bg-surface/70 print:mx-0 print:my-0 print:p-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15px] leading-snug font-medium text-ink">
                        <Link
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="editorial-link inline-flex items-baseline gap-0.5"
                        >
                          <span>{project.name}</span>
                          <span
                            className="text-[11px] text-muted"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </Link>
                      </h3>

                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.stacks.map((stack) => (
                          <span
                            key={stack}
                            className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {stack}
                          </span>
                        ))}
                      </div>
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

                  {/* Collapsed preview */}
                  {!isExpanded && (
                    <p className="no-print mt-2 line-clamp-1 text-[14px] text-muted/85">
                      {project.description}
                    </p>
                  )}

                  {/* Expanded Details */}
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
                            {project.description}
                          </p>
                          <div className="mt-2.5">
                            <Link
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="editorial-link font-mono text-[12px] text-muted hover:text-ink"
                            >
                              {formatHost(project.link)} ↗
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Print view always shows full verbatim description */}
                  <div className="print-only hidden pt-1.5">
                    <p className="text-[10pt] leading-relaxed text-muted">
                      {project.description}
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
