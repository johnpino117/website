import { SocialProofItem } from '@/components/social-proof-item';
import { SOCIAL_PROOF_LOGOS, SOCIAL_PROOF_TITLE } from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import type { SocialProofLogo } from '@/types';

export function SocialProof() {
  // Hide the entire section if there's no title or no logos
  if (
    !isNonEmptyString(SOCIAL_PROOF_TITLE) ||
    !SOCIAL_PROOF_LOGOS ||
    SOCIAL_PROOF_LOGOS.length === 0
  ) {
    return null;
  }

  // Type assertion to help TypeScript understand the structure
  const logos = SOCIAL_PROOF_LOGOS as SocialProofLogo[];

  return (
    <section
      id="social-proof"
      className="mx-auto min-h-72 max-w-[80rem] overflow-hidden px-6 py-24 text-center md:px-8"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <h2 className="text-center font-semibold text-muted-foreground text-sm">
          {SOCIAL_PROOF_TITLE}
        </h2>
        <div className="mt-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16 [&_path]:fill-foreground">
            {logos.map((logo) => (
              <SocialProofItem key={logo.name} image={logo.image} />
            ))}
          </ul>
        </div>
      </div>
      <div className="-z-[2] after:-left-1/2 pointer-events-none relative mx-auto mt-[-33rem] mb-[-40rem] h-[80rem] overflow-hidden [--color:hsl(var(--accent))] [mask-image:radial-gradient(ellipse_at_center_center,#000,transparent_50%)] before:absolute before:inset-0 before:h-full before:w-full before:opacity-60 after:absolute after:top-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[50%] after:border-border after:border-t after:bg-background sm:mt-[-25rem] sm:mb-[-32rem] sm:h-[70rem] dark:before:opacity-40 before:[background-image:radial-gradient(circle_at_bottom_center,var(--color),transparent_70%)]" />
    </section>
  );
}
