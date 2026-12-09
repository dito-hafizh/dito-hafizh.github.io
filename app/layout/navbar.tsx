'use client';

import { useTheme } from '@/context/theme-context';
import { ME } from '@/data';
import Link from 'next/link';
import { useCallback, useState } from 'react';
import {
  HiOutlineClipboardCopy,
  HiOutlineMoon,
  HiOutlinePrinter,
  HiOutlineSun,
} from 'react-icons/hi';

const NAV_ITEMS = [
  { name: 'Experience', href: '#work' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Publications', href: '#publications' },
];

export default function Navbar() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers or restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = ME.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto max-w-[680px] px-5 sm:px-6">
        <div className="flex h-12 items-center justify-between gap-3 sm:h-14 sm:gap-4">
          {/* Mobile: Home / Name anchor */}
          <Link
            href="#about"
            className="truncate text-[13px] font-medium text-ink sm:hidden"
          >
            {ME.name}
          </Link>

          {/* Desktop: Single-row Editorial Anchor Nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 text-[13px] text-muted sm:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-ink"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Header Actions: Copy Email, Print / PDF, Dark Mode Toggle */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 text-[12px] font-medium text-ink transition-colors hover:bg-surface"
            >
              {copied ? (
                <span>Copied ✓</span>
              ) : (
                <>
                  <HiOutlineClipboardCopy className="h-3.5 w-3.5 text-muted" />
                  <span className="hidden sm:inline">Copy Email</span>
                  <span className="sm:hidden">Email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print or save as PDF"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-canvas px-2.5 py-1 text-[12px] font-medium text-ink transition-colors hover:bg-surface"
            >
              <HiOutlinePrinter className="h-3.5 w-3.5 text-muted" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              title={
                mounted && theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {mounted && theme === 'dark' ? (
                <HiOutlineSun className="h-3.5 w-3.5" />
              ) : (
                <HiOutlineMoon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile: Full-width second row so all sections fit without horizontal scroll */}
        <nav
          aria-label="Mobile sections"
          className="flex items-center justify-between border-t border-hairline/70 py-2 text-[12.5px] text-muted sm:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition-colors hover:text-ink"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
