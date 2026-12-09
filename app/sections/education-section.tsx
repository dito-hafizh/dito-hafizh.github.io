'use client';

import { EDUCATIONS } from '@/data';
import { getLocationLabel } from '@/lib/cv-insights';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-hairline pt-12 sm:pt-14 print:pt-6"
    >
      <h2 className="mb-6 text-[13px] font-medium text-ink">Education</h2>

      <div className="space-y-6">
        {EDUCATIONS.map((education) => {
          const location = getLocationLabel(education.city, education.country);

          return (
            <article
              key={`${education.school}-${education.startDate}`}
              className="print-break-avoid grid grid-cols-1 gap-y-1 sm:grid-cols-[140px_1fr] sm:gap-x-6 print:grid-cols-[140px_1fr] print:gap-x-6"
            >
              <div className="pt-[2px] font-mono text-[12px] text-muted tabular-nums">
                {education.startDate} — {education.endDate}
              </div>

              <div className="min-w-0">
                <h3 className="text-[15px] leading-snug font-medium text-ink">
                  {education.degree}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-muted">
                  {education.school}
                  {location ? ` · ${location}` : ''}
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-muted">
                  {education.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
