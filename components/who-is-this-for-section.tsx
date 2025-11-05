import { AlertCircle } from 'lucide-react';

import { FeatureHoverCard } from '@/components/feature-hover-card';
import {
  WHO_IS_THIS_FOR_FEATURES,
  WHO_IS_THIS_FOR_TITLE,
  WHO_IS_THIS_FOR_WARNING,
} from '@/constants';
import { getIconByName } from '@/lib/icon-map';

export function WhoIsThisForSection() {
  return (
    <section
      id="who-is-this-for-section"
      className="container flex flex-col items-center gap-6 py-24 sm:gap-7"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-balance text-center font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
          {WHO_IS_THIS_FOR_TITLE}
        </h2>
      </div>
      <p className="max-w-xl text-balance text-center text-lg text-muted-foreground">
        {WHO_IS_THIS_FOR_WARNING}
      </p>
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-4 py-10 md:grid-cols-2 lg:grid-cols-4">
        {WHO_IS_THIS_FOR_FEATURES.map((feature, index) => {
          // Use the icon name from the feature object or default to 'alert-circle'
          const Icon = feature.icon ? getIconByName(feature.icon) : AlertCircle;
          return (
            <FeatureHoverCard
              key={feature.title}
              icon={Icon}
              title={feature.title}
              description={feature.description}
              className={index % 4 === 0 ? 'lg:border-l' : ''}
            />
          );
        })}
      </div>
    </section>
  );
}
