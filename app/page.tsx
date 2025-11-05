import { CalendlySection } from '@/components/calendly-section';
import { CaseStudiesSection } from '@/components/case-studies-section';
import { GuaranteeSection } from '@/components/cta-section';
import { Faq } from '@/components/faq';
import { Hero } from '@/components/hero';
import { HowDoesItWorkSection } from '@/components/how-does-it-work-section';
import { SocialProof } from '@/components/social-proof';
import { WhatToExpectSection } from '@/components/what-to-expect-section';
import { WhoIsThisForSection } from '@/components/who-is-this-for-section';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <WhoIsThisForSection />
      <WhatToExpectSection />
      <CaseStudiesSection />
      <HowDoesItWorkSection />
      <GuaranteeSection />
      <CalendlySection />
      <Faq />
    </>
  );
}
