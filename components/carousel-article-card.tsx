import Image from 'next/image';
import Link from 'next/link';

import { Card, CardContent } from '@/components/ui/card';
import { CarouselItem } from '@/components/ui/carousel';
import { cn } from '../lib/utils';

interface CarouselArticleCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  date: string;
  className?: string;
}

export function CarouselArticleCard({
  title,
  description,
  category,
  image,
  date,
  className,
}: CarouselArticleCardProps) {
  return (
    <CarouselItem className={cn('md:basis-1/2 lg:basis-1/3', className)}>
      <div className="h-full p-1">
        <Link href="#">
          <Card className="h-full border-0 bg-transparent shadow-none">
            <CardContent className="flex h-full flex-col items-start gap-5 px-0">
              <div className="relative h-52 w-full">
                <Image
                  alt={title}
                  src={image}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4">
                <h4 className="font-semibold text-lg">{title}</h4>
                <p className="mb-auto text-muted-foreground">{description}</p>
                <div className="flex items-center gap-3">
                  <span className="rounded-full border bg-accent px-3 py-0.5 text-accent-foreground text-sm">
                    {category}
                  </span>
                  <span className="text-muted-foreground text-sm">{date}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </CarouselItem>
  );
}
