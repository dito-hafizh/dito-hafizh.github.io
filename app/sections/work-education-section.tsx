'use client';

import EducationSection from '@/sections/education-section';
import WorkSection from '@/sections/work-section';

export default function WorkEducationSection() {
  return (
    <div className="space-y-12 sm:space-y-16">
      <WorkSection />
      <EducationSection />
    </div>
  );
}
