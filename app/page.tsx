import AboutSection from '@/sections/about-section';
import CertificationSection from '@/sections/certification-section';
import EducationSection from '@/sections/education-section';
import ProjectSection from '@/sections/project-section';
import PublicationSection from '@/sections/publication-section';
import WorkSection from '@/sections/work-section';
import QuickPing from '@/ui/quick-ping';

export default function Home() {
  return (
    <>
      <div className="space-y-12 sm:space-y-16 print:space-y-6">
        <AboutSection />
        <WorkSection />
        <ProjectSection />
        <EducationSection />
        <PublicationSection />
        <CertificationSection />
      </div>
      <QuickPing />
    </>
  );
}
