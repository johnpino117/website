import { ChevronRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  GUARANTEE_CTA_TEXT,
  GUARANTEE_DESCRIPTION,
  GUARANTEE_TITLE,
} from '@/constants';

export function GuaranteeSection() {
  return (
    <section id="guarantee-section" className="py-14">
      <div className="container z-10">
        <div className="mx-auto size-24 rounded-[2rem] border bg-background/10 p-3 shadow-2xl backdrop-blur-md lg:size-32 dark:bg-muted/5">
          <ShieldCheck
            size={16}
            className="mx-auto size-16 text-primary lg:size-24"
          />
        </div>
        <div className="z-10 mt-4 flex flex-col items-center text-center">
          <h2 className="font-bold font-heading text-3xl text-foreground lg:text-4xl">
            {GUARANTEE_TITLE}
          </h2>
          <p className="mt-2 text-muted-foreground">{GUARANTEE_DESCRIPTION}</p>
          <Button
            size="lg"
            asChild
            variant="outline"
            className="group mt-4 rounded-full px-6 hover:bg-border"
          >
            <Link
              href="/#calendly-section"
              className="group mt-4 px-6 transition-all duration-300 ease-out"
            >
              {GUARANTEE_CTA_TEXT}
              <ChevronRight
                size={16}
                className="ml-1 size-4 transition-all duration-300 ease-out group-hover:translate-x-1"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
