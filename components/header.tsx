'use client';
import {
  BLOG_SECTION_TITLE,
  CASE_STUDIES,
  COMPANY_NAME,
  SOCIAL_PROOF_LOGOS,
  SOCIAL_PROOF_TITLE,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import { motion } from 'framer-motion';
import Link from 'next/link';
import type React from 'react';
import { useRef, useState } from 'react';
import Logo from './logo';

interface NavItem {
  name: string;
  href: string;
}

// Define base navigation items
const baseNavs: NavItem[] = [
  { name: 'How It Works', href: '/#how-does-it-work-section' },
];

// Define conditional navigation items
const caseStudiesNav: NavItem = {
  name: 'Case Studies',
  href: '/#case-studies-section',
};
const socialProofNav: NavItem = {
  name: 'Social Proof',
  href: '/#social-proof',
};
const blogNav: NavItem = { name: 'Blog', href: '/blog' };
const faqNav: NavItem = { name: 'FAQ', href: '/#faq' };

const contactNav: NavItem = { name: 'Contact', href: '/#calendly-section' };

export function Header() {
  const ref = useRef<HTMLUListElement>(null);
  const [left, setLeft] = useState(0);
  const [width, setWidth] = useState(0);
  const [opacity, setOpacity] = useState(0);

  // Build navigation items based on available content
  const navs: NavItem[] = [...baseNavs];

  // Add Case Studies nav item if case studies exist
  if (CASE_STUDIES && CASE_STUDIES.length > 0) {
    navs.push(caseStudiesNav);
  }

  // Add Social Proof nav item if social proof exists
  if (
    isNonEmptyString(SOCIAL_PROOF_TITLE) &&
    SOCIAL_PROOF_LOGOS &&
    SOCIAL_PROOF_LOGOS.length > 0
  ) {
    navs.push(socialProofNav);
  }

  // Add Blog nav item if blog section exists
  if (isNonEmptyString(BLOG_SECTION_TITLE)) {
    navs.push(blogNav);
  }

  // Always add FAQ nav item
  navs.push(faqNav);

  const handleMouseEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    const node = e.currentTarget;
    const rect = node.getBoundingClientRect();
    setLeft(node.offsetLeft);
    setWidth(rect.width);
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <header className="sticky top-0 z-50 w-full pt-4">
      <div className="mx-auto max-w-5xl">
        <ul
          onMouseLeave={handleMouseLeave}
          className="relative flex w-full items-center justify-between rounded-full border bg-card/80 p-1.5 backdrop-blur-sm dark:bg-black/80"
          ref={ref}
        >
          <li className="z-10 flex items-center px-4 py-2">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
              <span className="hidden font-semibold text-base md:inline">
                {COMPANY_NAME}
              </span>
            </Link>
          </li>
          <div className="flex items-center">
            {/* Desktop Navigation */}
            <div className="hidden items-center md:flex">
              {navs.slice(0, -1).map((item) => (
                <li
                  key={item.name}
                  onMouseEnter={handleMouseEnter}
                  className="z-10 block cursor-pointer px-4 py-2 font-medium text-primary/60 text-sm tracking-tight transition-colors duration-200 hover:text-primary"
                >
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </div>
            {/* Contact Button (shown on both mobile and desktop) */}
            <li
              onMouseEnter={handleMouseEnter}
              className="z-10 block cursor-pointer px-4 py-2 font-medium text-primary/60 text-sm tracking-tight transition-colors duration-200 hover:text-primary"
            >
              <Link href={contactNav.href}>{contactNav.name}</Link>
            </li>
          </div>
          <motion.li
            animate={{ left, width, opacity }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute inset-0 my-1.5 hidden rounded-full bg-secondary md:block"
          />
        </ul>
      </div>
    </header>
  );
}
