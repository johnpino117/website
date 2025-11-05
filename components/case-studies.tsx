'use client';
import { motion } from 'framer-motion';
import { ArrowRight, HelpCircle } from 'lucide-react';
import Image from 'next/image';

import type React from 'react';

interface CaseStudy {
  thumbnailUrl: string;
  title: string;
  description: string;
  link: string;
}

export default function CaseStudies({
  caseStudies,
}: {
  caseStudies: CaseStudy[];
  header?: string;
  paragraph?: string;
  customHeader?: React.ReactNode;
}) {
  // Return null if there are no case studies
  if (!caseStudies || caseStudies.length === 0) {
    return null;
  }

  // Create a placeholder card if there's an odd number of case studies
  const isOddCount = caseStudies.length % 2 !== 0;
  const displayStudies = [...caseStudies];

  if (isOddCount) {
    displayStudies.push({
      thumbnailUrl: '/placeholder-image.jpg', // You can create a placeholder image at this path
      title: 'You could be the next success story...',
      description:
        'Join our community of successful partners and discover how we can help your business grow.',
      link: '/#calendly-section',
    });
  }

  // Helper function to render the thumbnail area
  const renderThumbnail = (study: CaseStudy, index: number) => {
    if (study.thumbnailUrl === '/placeholder-image.jpg') {
      return (
        <a
          href={study.link}
          className="flex h-full w-full items-center justify-center"
        >
          <HelpCircle className="h-24 w-24 text-muted-foreground/50" />
        </a>
      );
    }

    if (study.link.startsWith('http')) {
      return (
        <a
          href={study.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full w-full"
        >
          <Image
            src={study.thumbnailUrl}
            alt=""
            className="object-contain"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={index < 2}
          />
        </a>
      );
    }

    return (
      <Image
        src={study.thumbnailUrl}
        alt=""
        className="object-contain"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        priority={index < 2}
      />
    );
  };

  // Helper function to render the CTA
  const renderCTA = (study: CaseStudy) => {
    if (!study.link) {
      return null;
    }

    if (study.thumbnailUrl === '/placeholder-image.jpg') {
      return (
        <a
          href={study.link}
          className="flex items-center gap-2 text-primary hover:underline"
        >
          Book a call
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      );
    }

    return (
      <>
        Watch the case study
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </>
    );
  };

  return (
    <div className="grid w-full gap-6 md:grid-cols-2">
      {displayStudies.map((study, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileHover={{
            scale: 1.02,
            backgroundColor: 'hsl(var(--card))',
            transition: {
              type: 'spring',
              stiffness: 300,
              damping: 10,
            },
          }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { delay: (index + 1) * 0.2 },
          }}
          style={{
            border: '1px solid hsl(var(--border) / 0.8)',
            borderRadius: '0.75rem',
          }}
        >
          <div className="group flex flex-col overflow-hidden rounded-xl bg-card/50 shadow-sm transition-all dark:bg-card/30">
            <div className="relative aspect-[23/12] w-full overflow-hidden bg-[#000000]">
              {renderThumbnail(study, index)}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex-1">
                <h2 className="font-bold text-2xl text-foreground leading-tight tracking-tight">
                  {study.title}
                </h2>
                <p className="mt-4 text-muted-foreground">
                  {study.description}
                </p>
              </div>
              {study.link && (
                <div className="mt-auto flex items-center gap-2 pt-4 font-semibold text-primary">
                  {renderCTA(study)}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
