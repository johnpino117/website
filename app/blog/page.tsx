import { BlogSection } from '@/components/blog-section';
import { Button } from '@/components/ui/button';
import {
  BLOG_ARTICLES,
  BLOG_SECTION_BADGE,
  BLOG_SECTION_SUBTITLE,
  BLOG_SECTION_TITLE,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import Link from 'next/link';

export default function BlogPage() {
  // Check if blog section is enabled
  const isBlogEnabled =
    isNonEmptyString(BLOG_SECTION_BADGE) &&
    isNonEmptyString(BLOG_SECTION_TITLE) &&
    isNonEmptyString(BLOG_SECTION_SUBTITLE) &&
    BLOG_ARTICLES &&
    BLOG_ARTICLES.length > 0;

  // If blog section is not enabled, show a message and link to homepage
  if (!isBlogEnabled) {
    return (
      <div className="container flex flex-col items-center justify-center py-24 text-center">
        <h1 className="mb-6 font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
          Blog Coming Soon
        </h1>
        <p className="mb-8 max-w-2xl text-balance text-lg text-muted-foreground">
          We're working on creating valuable content for you. Please check back
          later.
        </p>
        <Button asChild>
          <Link href="/">Return to Homepage</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <BlogSection />
    </>
  );
}
