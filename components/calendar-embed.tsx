'use client';
import { CALENDAR_SYSTEM, CALENDLY_LINK, GHL_EMBED_CODE } from '@/constants';
import { useTheme } from 'next-themes';
import { Suspense, useEffect, useState } from 'react';
import { InlineWidget } from 'react-calendly';

export function CalendarEmbed() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[700px] items-center justify-center md:h-[700px]">
          Loading calendar...
        </div>
      }
    >
      <CalendarContent />
    </Suspense>
  );
}

function CalendarContent() {
  const { theme } = useTheme();
  const [colors, setColors] = useState({
    bg: '1a1a1a',
    text: 'ffffff',
    primary: 'ffffff',
  });
  // For client-side rendering of GHL embed code
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setColors({
      bg: theme === 'dark' ? '1a1a1a' : 'ffffff',
      text: theme === 'dark' ? 'ffffff' : '000000',
      primary: theme === 'dark' ? 'ffffff' : '000000',
    });
  }, [theme]);

  // Calendly implementation
  if (CALENDAR_SYSTEM === 'calendly') {
    return (
      <div className="relative mx-auto w-full max-w-7xl px-4">
        <div className="h-[700px] md:h-[700px]">
          <InlineWidget
            url={`${CALENDLY_LINK}?hide_gdpr_banner=1&background_color=${colors.bg}&text_color=${colors.text}&primary_color=${colors.primary}`}
            styles={{
              height: '100%',
              width: '100%',
            }}
          />
        </div>
      </div>
    );
  }

  // GHL implementation
  if (CALENDAR_SYSTEM === 'ghl' && mounted && GHL_EMBED_CODE) {
    return (
      <div className="relative mx-auto w-full max-w-7xl px-4">
        <div className="ghl-calendar-embed h-[700px] md:h-[700px]">
          {/* Using iframe instead of dangerouslySetInnerHTML for security */}
          <iframe
            src={
              GHL_EMBED_CODE.startsWith('http') ? GHL_EMBED_CODE : 'about:blank'
            }
            className="h-full w-full border-0"
            title="GoHighLevel Calendar"
            allow="camera; microphone; autoplay; encrypted-media; fullscreen;"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  // Fallback or loading state
  return (
    <div className="flex h-[700px] items-center justify-center md:h-[700px]">
      Calendar not configured
    </div>
  );
}
