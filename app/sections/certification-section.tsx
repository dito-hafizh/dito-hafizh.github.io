'use client';

import { CERTIFICATIONS } from '@/data/certification';
import Link from 'next/link';
import { useSyncExternalStore } from 'react';

function parseDate(dateStr: string): Date {
  if (!dateStr) return new Date(0);
  const normalizedDateStr = dateStr.trim().toLowerCase();
  if (normalizedDateStr === 'present') return new Date();

  const date = new Date(dateStr);
  if (!Number.isNaN(date.getTime())) return date;

  const parts = normalizedDateStr.split(/\s+/);
  if (parts.length === 2) {
    const months: Record<string, number> = {
      jan: 0,
      feb: 1,
      mar: 2,
      apr: 3,
      may: 4,
      jun: 5,
      jul: 6,
      aug: 7,
      sep: 8,
      oct: 9,
      nov: 10,
      dec: 11,
    };
    const month = months[parts[0].slice(0, 3)];
    const year = Number.parseInt(parts[1], 10);
    if (month !== undefined && !Number.isNaN(year)) {
      return new Date(year, month + 1, 0);
    }
  }
  return new Date(0);
}

const emptySubscribe = () => () => {};

export default function CertificationSection() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section
      id="certifications"
      className="border-t border-hairline pt-12 sm:pt-14 print:pt-6"
    >
      <h2 className="mb-6 text-[13px] font-medium text-ink">Certifications</h2>

      <div className="space-y-6">
        {CERTIFICATIONS.map((certification) => {
          const expirationDate = parseDate(certification.endDate);
          const isExpired = isMounted ? expirationDate < new Date() : false;

          return (
            <article
              key={certification.name}
              className="print-break-avoid grid grid-cols-1 gap-y-1 sm:grid-cols-[140px_1fr] sm:gap-x-6 print:grid-cols-[140px_1fr] print:gap-x-6"
            >
              <div className="pt-[2px] font-mono text-[12px] text-muted tabular-nums">
                {certification.startDate} — {certification.endDate}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="text-[15px] leading-snug font-medium text-ink">
                    <Link
                      href={certification.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      {certification.name}
                      <span
                        className="ml-1 inline-block text-[11px] text-muted"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </Link>
                  </h3>
                  {isMounted && (
                    <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10.5px] text-muted">
                      {isExpired ? 'Expired' : 'Active'}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[13.5px] text-muted">
                  {certification.issuer}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
