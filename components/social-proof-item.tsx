import Image from 'next/image';

interface SocialProofItemProps {
  image: string;
  className?: string;
}

export function SocialProofItem({ image, className }: SocialProofItemProps) {
  return (
    <li className={className}>
      <Image
        alt="Company Logo"
        src={image}
        width={112}
        height={32}
        className="h-8 w-28 px-2 brightness-100 dark:brightness-0 dark:invert"
      />
    </li>
  );
}
