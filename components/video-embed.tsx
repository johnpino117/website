'use client';

import HeroVideoDialog from '@/components/magicui/hero-video-dialog';

// YouTube video ID extraction regex
const YOUTUBE_VIDEO_ID_REGEX =
  /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;

interface VimeoEmbedProps {
  videoUrl?: string;
  thumbnailUrl?: string;
  className?: string;
}

export function VimeoEmbed({
  videoUrl,
  thumbnailUrl,
  className,
}: VimeoEmbedProps) {
  // If no videoUrl is provided, return null to make the component disappear
  if (!videoUrl) {
    return null;
  }

  // Default YouTube video URL if none provided (this is now just a fallback)
  const videoSrc = videoUrl;

  // Extract YouTube video ID and get thumbnail if available
  const getYouTubeThumbnail = (url: string) => {
    // Extract YouTube video ID from various URL formats
    const match = url.match(YOUTUBE_VIDEO_ID_REGEX);

    return match && match[2].length === 11
      ? `https://img.youtube.com/vi/${match[2]}/maxresdefault.jpg`
      : undefined;
  };

  // Try to get YouTube thumbnail if it's a YouTube video
  const youtubeThumbnail = videoUrl ? getYouTubeThumbnail(videoUrl) : undefined;

  // Use provided thumbnail or YouTube thumbnail
  const thumbnailSrc =
    thumbnailUrl && thumbnailUrl !== '' ? thumbnailUrl : youtubeThumbnail;

  return (
    <div className={`relative ${className || ''}`}>
      <HeroVideoDialog
        className="block dark:hidden"
        animationStyle="from-center"
        videoSrc={videoSrc}
        thumbnailSrc={thumbnailSrc}
        thumbnailAlt="VSL"
      />
      <HeroVideoDialog
        className="hidden dark:block"
        animationStyle="from-center"
        videoSrc={videoSrc}
        thumbnailSrc={thumbnailSrc}
        thumbnailAlt="VSL"
      />
    </div>
  );
}
