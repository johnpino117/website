import { Particles } from '@/components/magicui/particles';
import { TextShimmer } from '@/components/magicui/text-shimmer';
import { Button } from '@/components/ui/button';
import {
  HERO_ATTENTION_TEXT,
  HERO_CTA_TEXT,
  HERO_HEADLINE,
  HERO_SUBHEADLINE,
  VSL_URL,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { VimeoEmbed } from './video-embed';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-[80rem] px-6 pt-32 pb-24 text-center md:px-8"
    >
      <div className="group inline-flex max-w-md translate-y-[-1rem] animate-fade-in items-center justify-between gap-1 rounded-full border bg-secondary px-5 py-2 text-secondary-foreground text-sm transition-all ease-in hover:cursor-pointer hover:bg-white/20">
        <TextShimmer className="inline-flex items-center justify-center">
          <span className="text-secondary-foreground/60 text-sm">
            {HERO_ATTENTION_TEXT}
          </span>
          <ArrowRight
            size={20}
            className="ml-1 size-4 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5"
          />
        </TextShimmer>
      </div>
      <h1 className="translate-y-[-1rem] animate-fade-in text-balance bg-gradient-to-br from-30% from-foreground to-foreground/40 bg-clip-text py-6 text-center font-heading font-medium text-4xl text-transparent leading-none tracking-tighter caret-foreground opacity-0 [--animation-delay:200ms] sm:text-5xl md:text-6xl lg:text-7xl">
        {HERO_HEADLINE}
      </h1>
      <p className="mx-auto mb-12 max-w-xl translate-y-[-1rem] animate-fade-in text-balance text-lg text-muted-foreground tracking-tight opacity-0 [--animation-delay:400ms] md:text-xl">
        {HERO_SUBHEADLINE}
      </p>
      {isNonEmptyString(VSL_URL) && (
        <div className="relative mt-[8rem] animate-fade-up opacity-0 [--animation-delay:400ms]">
          <div className="-inset-8 absolute rounded-[2rem] bg-gradient-to-br from-amber-400/20 via-orange-300/10 to-transparent blur-2xl dark:from-orange-400/20 dark:via-amber-300/10" />
          <div className="relative">
            <VimeoEmbed
              videoUrl={VSL_URL}
              className="h-full w-full rounded-[inherit]"
            />
          </div>
        </div>
      )}
      <Button
        className="mt-8 translate-y-[-1rem] animate-fade-in gap-1 rounded-lg opacity-0 ease-in-out [--animation-delay:600ms]"
        asChild
      >
        <Link href="/#calendly-section">
          <span>{HERO_CTA_TEXT}</span>
          <ArrowRight
            size={20}
            className="ml-1 size-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1"
          />
        </Link>
      </Button>
      <Particles
        ease={70}
        size={0.05}
        color="currentColor"
        quantity={100}
        staticity={40}
        className="-z-10 absolute inset-0 h-full text-foreground/10"
      />
    </section>
  );
}
