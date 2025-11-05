import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ABOUT_SECTION_BADGE,
  ABOUT_SECTION_CTA_TEXT,
  ABOUT_SECTION_DESCRIPTION,
  ABOUT_SECTION_FEATURE_1,
  ABOUT_SECTION_FEATURE_2,
  ABOUT_SECTION_TITLE,
  FOUNDER_IMAGE_URL,
  FOUNDER_NAME,
  FOUNDER_TITLE,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function AboutSection() {
  // Check if founder image URL is provided and valid
  const hasFounderImage = isNonEmptyString(FOUNDER_IMAGE_URL);

  return (
    <section className="container py-24">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div className="flex flex-col gap-6">
          <div>
            <Badge className="mb-3">{ABOUT_SECTION_BADGE}</Badge>
            <h2 className="mb-4 font-heading font-semibold text-3xl tracking-tight sm:text-4xl md:text-5xl">
              {ABOUT_SECTION_TITLE}
            </h2>
            <p className="max-w-lg text-lg text-muted-foreground">
              {ABOUT_SECTION_DESCRIPTION}
            </p>
          </div>

          <div className="mt-2 space-y-4">
            <div className="flex items-start gap-2">
              <div className="mt-1 rounded-full bg-primary/10 p-1">
                <ArrowRight className="h-4 w-4 text-primary" />
              </div>
              <p className="text-muted-foreground">{ABOUT_SECTION_FEATURE_1}</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="mt-1 rounded-full bg-primary/10 p-1">
                <ArrowRight className="h-4 w-4 text-primary" />
              </div>
              <p className="text-muted-foreground">{ABOUT_SECTION_FEATURE_2}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link
                href="/#calendly-section"
                className="h-12 cursor-pointer text-base md:px-9"
              >
                {ABOUT_SECTION_CTA_TEXT}
              </Link>
            </Button>
          </div>
        </div>

        {hasFounderImage && (
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-background/20 to-transparent" />
              <Image
                alt={`${FOUNDER_NAME} Portrait`}
                src={FOUNDER_IMAGE_URL}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="-bottom-6 -left-6 absolute right-6 z-20 rounded-xl border border-border bg-background/80 p-6 shadow-lg backdrop-blur">
              <h3 className="mb-1 font-semibold text-xl">{FOUNDER_NAME}</h3>
              <p className="text-muted-foreground">{FOUNDER_TITLE}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
