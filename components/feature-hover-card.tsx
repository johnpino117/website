import type { LucideProps } from 'lucide-react';

import type React from 'react';

import { cn } from '../lib/utils';

interface FeatureHoverCardProps {
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
  >;
  className?: string;
}

export function FeatureHoverCard({
  icon: Icon,
  title,
  description,
  className,
}: FeatureHoverCardProps) {
  return (
    <div
      className={cn(
        'group/feature relative flex flex-col rounded-xl from-primary/20 to-transparent py-10 transition-all duration-300 ease-in-out hover:bg-gradient-to-t lg:border-r lg:border-b dark:from-primary/10',
        className
      )}
    >
      <div className="absolute inset-0 z-0 rounded-xl bg-background" />
      <div className="relative z-10 mb-4 px-10">
        <Icon
          size={24}
          className="text-primary transition-colors duration-300 ease-in-out"
        />
      </div>
      <div className="relative z-10 mb-2 px-10 font-bold text-foreground text-lg">
        <div className="absolute inset-y-0 left-0 h-6 w-1 origin-center rounded-r-full bg-neutral-300 transition-all duration-300 ease-in-out group-hover/feature:h-8 group-hover/feature:bg-primary dark:bg-neutral-700" />
        {title}
      </div>
      <p className="relative z-10 max-w-xs px-10 text-muted-foreground text-sm">
        {description}
      </p>
    </div>
  );
}
