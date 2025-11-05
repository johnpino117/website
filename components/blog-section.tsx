import { CarouselArticleCard } from '@/components/carousel-article-card';
import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  BLOG_ARTICLES,
  BLOG_SECTION_BADGE,
  BLOG_SECTION_SUBTITLE,
  BLOG_SECTION_TITLE,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import type { BlogArticle } from '@/types';

// Note: Blog articles are now loaded from constants.ts
// In a real app, this data would likely come from a CMS or API.

export function BlogSection() {
  // Hide the entire section if any of the blog section constants are empty
  // or if there are no blog articles
  if (
    !isNonEmptyString(BLOG_SECTION_BADGE) ||
    !isNonEmptyString(BLOG_SECTION_TITLE) ||
    !isNonEmptyString(BLOG_SECTION_SUBTITLE) ||
    !BLOG_ARTICLES ||
    !Array.isArray(BLOG_ARTICLES) ||
    BLOG_ARTICLES.length === 0
  ) {
    return null;
  }

  // Type assertion to help TypeScript understand the structure
  const articles = BLOG_ARTICLES as BlogArticle[];

  return (
    <section className="container flex flex-col items-center gap-6 py-24 sm:gap-7">
      <div className="flex flex-col gap-3">
        <span className="text-center font-bold text-primary uppercase">
          {BLOG_SECTION_BADGE}
        </span>
        <h2 className="text-balance text-center font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
          {BLOG_SECTION_TITLE}
        </h2>
      </div>
      <p className="max-w-2xl text-balance text-center text-lg text-muted-foreground">
        {BLOG_SECTION_SUBTITLE}
      </p>
      <Carousel
        opts={{ loop: true, align: 'start' }}
        className="mt-6 w-full px-4 xl:px-0"
      >
        <CarouselPrevious className="-left-6 xl:-left-12 size-7 xl:size-8" />
        <CarouselContent className="pb-4">
          {articles.map((article, index) => (
            <CarouselArticleCard
              key={index}
              date={article.date}
              image={article.image}
              title={article.title}
              category={article.category}
              description={article.description}
            />
          ))}
        </CarouselContent>
        <CarouselNext className="-right-6 xl:-right-12 size-7 xl:size-8" />
      </Carousel>
    </section>
  );
}
