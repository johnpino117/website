import {
  CALENDAR_SYSTEM,
  CALENDLY_LINK,
  CALENDLY_SUBTITLE,
  CALENDLY_TITLE,
  GHL_EMBED_CODE,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import { CalendarEmbed } from './calendar-embed';

export function CalendlySection() {
  // Hide the section if calendar system is not configured properly
  if (
    (CALENDAR_SYSTEM === 'ghl' && !isNonEmptyString(GHL_EMBED_CODE)) ||
    (CALENDAR_SYSTEM === 'calendly' && !isNonEmptyString(CALENDLY_LINK))
  ) {
    return null;
  }

  return (
    <section
      id="calendly-section"
      className="container flex flex-col items-center gap-6 py-24 sm:gap-7"
    >
      <h2 className="text-balance text-center font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
        {CALENDLY_TITLE}
      </h2>
      <p className="-mt-1 sm:-mt-2 max-w-lg text-balance text-center text-lg text-muted-foreground">
        {CALENDLY_SUBTITLE}
      </p>
      <CalendarEmbed />
    </section>
  );
}
