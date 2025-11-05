'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '../lib/utils';

interface NavItemProps {
  label: string;
  href: string;
  className?: string;
}

export function NavItem({ label, href, className }: NavItemProps) {
  return (
    <motion.li
      exit={{ y: '-20px', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      initial={{ y: '-20px', opacity: 0 }}
      transition={{ ease: 'easeOut', duration: 0.2 }}
      className={cn('border-b py-0.5 pl-6 md:border-none', className)}
    >
      <Link
        href={href}
        className="flex h-[3.5rem] w-full items-center text-xl transition-[color,transform] duration-300 md:translate-y-0 md:text-sm md:transition-colors"
      >
        {label}
      </Link>
    </motion.li>
  );
}
