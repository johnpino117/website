'use client';
import { useTheme } from 'next-themes';
import { Suspense, useEffect, useState } from 'react';
import { InlineWidget } from 'react-calendly';

interface CalendlyProps {
  defaultEventLink: string;
  backgroundColor?: string;
  textColor?: string;
  primaryColor?: string;
  useThemeColors?: boolean;
}

export function Calendly({
  defaultEventLink,
  backgroundColor = '000000',
  textColor = 'e0e0e0',
  primaryColor = 'ffffff',
  useThemeColors = false,
}: CalendlyProps) {
  return (
    <Suspense
      fallback={
        <div className="flex h-[700px] items-center justify-center md:h-[700px]">
          Loading calendar...
        </div>
      }
    >
      <CalendlyContent
        defaultEventLink={defaultEventLink}
        backgroundColor={backgroundColor}
        textColor={textColor}
        primaryColor={primaryColor}
        useThemeColors={useThemeColors}
      />
    </Suspense>
  );
}

function CalendlyContent({
  defaultEventLink,
  backgroundColor,
  textColor,
  primaryColor,
  useThemeColors,
}: CalendlyProps) {
  const { theme } = useTheme();
  const [colors, setColors] = useState({
    bg: backgroundColor,
    text: textColor,
    primary: primaryColor,
  });

  useEffect(() => {
    if (useThemeColors) {
      setColors({
        bg: theme === 'dark' ? '1a1a1a' : 'ffffff',
        text: theme === 'dark' ? 'ffffff' : '000000',
        primary: theme === 'dark' ? 'ffffff' : '000000',
      });
    }
  }, [theme, useThemeColors]);

  return (
    <div className="relative mx-auto w-full max-w-7xl px-4">
      <div className="h-[700px] md:h-[700px]">
        <InlineWidget
          url={`${defaultEventLink}?hide_gdpr_banner=1&background_color=${colors.bg}&text_color=${colors.text}&primary_color=${colors.primary}`}
          styles={{
            height: '100%',
            width: '100%',
          }}
        />
      </div>
    </div>
  );
}
