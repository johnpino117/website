import {
  HOW_IT_WORKS_STEPS,
  HOW_IT_WORKS_SUBTITLE,
  HOW_IT_WORKS_TITLE,
} from '@/constants';
import { MagicCard } from './magicui/magic-card';

// Define gradients for the cards
const gradients = [
  { from: '#FF5CAA', to: '#6B46FE' },
  { from: '#23d5ab', to: '#23a6d5' },
  { from: '#ee7752', to: '#e73c7e' },
];

export function HowDoesItWorkSection() {
  return (
    <section
      id="how-does-it-work-section"
      className="container flex flex-col items-center gap-8 pt-20 pb-28 sm:gap-10"
    >
      <h1 className="max-w-2xl text-center font-heading font-semibold text-4xl tracking-tight sm:text-5xl">
        {HOW_IT_WORKS_TITLE}
      </h1>
      <p className="max-w-lg text-center text-lg text-muted-foreground sm:text-xl">
        {HOW_IT_WORKS_SUBTITLE}
      </p>
      <div className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-6">
        {HOW_IT_WORKS_STEPS.map((step, index) => {
          const gradient = gradients[index % gradients.length];
          return (
            <MagicCard
              key={step.title}
              className="flex flex-col p-8"
              gradientFrom={gradient.from}
              gradientTo={gradient.to}
              gradientOpacity={1}
            >
              <div className="flex h-full flex-col justify-between">
                <div className="pb-4" />
                <div className="transition duration-200 group-hover:translate-x-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <h3 className="mt-3 mb-3 font-bold font-sans text-foreground text-lg">
                    {step.title}
                  </h3>
                  <p className="font-normal font-sans text-md text-muted-foreground">
                    {step.description}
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
