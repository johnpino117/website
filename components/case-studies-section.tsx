import {
  CASE_STUDIES,
  CASE_STUDIES_SECTION_SUBTITLE,
  CASE_STUDIES_SECTION_TITLE,
} from '@/constants';
import type { CaseStudy } from '@/types';
import CaseStudies from './case-studies';

export function CaseStudiesSection() {
  // Hide the entire section if there are no case studies
  if (
    !CASE_STUDIES ||
    !Array.isArray(CASE_STUDIES) ||
    CASE_STUDIES.length === 0
  ) {
    return null;
  }

  // Type assertion to help TypeScript understand the structure
  const caseStudies = CASE_STUDIES as CaseStudy[];

  return (
    <section
      id="case-studies-section"
      className="container flex flex-col items-center gap-6 py-24 sm:gap-7"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-balance text-center font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
          {CASE_STUDIES_SECTION_TITLE}
        </h2>
      </div>
      <p className="max-w-xl text-balance text-center text-lg text-muted-foreground">
        {CASE_STUDIES_SECTION_SUBTITLE}
      </p>
      <CaseStudies caseStudies={caseStudies} />
    </section>
  );
}
