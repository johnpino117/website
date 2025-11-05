'use client';
import { Sparkles } from 'lucide-react';

import { MagicCard } from '@/components/magicui/magic-card';
import {
  WHAT_TO_EXPECT_FEATURES,
  WHAT_TO_EXPECT_SUBTITLE,
  WHAT_TO_EXPECT_TITLE,
} from '@/constants';
import { getIconByName } from '@/lib/icon-map';

const gradients = [
  { from: '#FF5CAA', to: '#6B46FE' },
  { from: '#23d5ab', to: '#23a6d5' },
  { from: '#ee7752', to: '#e73c7e' },
  { from: '#FE8BBB', to: '#9E7AFF' },
];

export function WhatToExpectSection() {
  return (
    <section
      id="what-to-expect-section"
      className="container flex flex-col items-center gap-6 py-24 sm:gap-7"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-balance text-center font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
          {WHAT_TO_EXPECT_TITLE}
        </h2>
      </div>
      <p className="max-w-2xl text-balance text-center text-lg text-muted-foreground">
        {WHAT_TO_EXPECT_SUBTITLE}
      </p>
      <div className="mt-6 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
        {WHAT_TO_EXPECT_FEATURES.map((feature, index) => {
          // Use the icon name from the feature object or default to 'sparkles'
          const Icon = feature.icon ? getIconByName(feature.icon) : Sparkles;
          const gradient = gradients[index % gradients.length];
          return (
            <MagicCard
              key={feature.title}
              className="flex flex-col p-8"
              gradientFrom={gradient.from}
              gradientTo={gradient.to}
              gradientOpacity={1}
            >
              <div className="flex h-full flex-col justify-between">
                <div className="pb-4" />
                <div className="transition duration-200 group-hover:translate-x-2">
                  <Icon size={24} className="text-primary" />
                  <h3 className="mt-3 mb-3 font-bold font-sans text-foreground text-lg">
                    {feature.title}
                  </h3>
                  <p className="font-normal font-sans text-md text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </MagicCard>
          );
        })}
      </div>
    </section>
  );
}
