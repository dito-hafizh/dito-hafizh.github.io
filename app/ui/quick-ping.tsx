'use client';

import { ME } from '@/data';
import { getMailtoUrl, getWhatsAppUrl } from '@/lib/cv-insights';
import ProfilePic from '@/ui/profile-pic';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaMedium, FaWhatsapp } from 'react-icons/fa';
import {
  HiOutlineChatAlt2,
  HiOutlineMail,
  HiOutlineX,
} from 'react-icons/hi';

const QUICK_STARTERS = [
  'Opportunity to collaborate',
  'Question about your work',
  'Just saying hello',
];

export default function QuickPing() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const composedMessage =
    message.trim() || `Hi ${ME.name}, I saw your CV and would love to connect.`;

  return (
    <div
      ref={containerRef}
      className="no-print fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Quick message composer"
            className="w-[310px] overflow-hidden rounded-2xl border border-hairline bg-canvas sm:w-[336px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <ProfilePic
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full border border-hairline object-cover"
                  />
                  <span
                    className="absolute right-0 bottom-0 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-canvas"
                    aria-hidden="true"
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-[13px] font-semibold text-ink">
                    {ME.name}
                  </p>
                  <p className="font-mono text-[11px] text-muted">
                    {ME.city}, {ME.country}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close message composer"
                className="cursor-pointer rounded-full p-1 text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                <HiOutlineX className="h-4 w-4" />
              </button>
            </div>

            {/* Chat body */}
            <div className="space-y-3 px-4 py-3.5">
              {/* Incoming message bubble */}
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-surface px-3.5 py-2.5 text-[13px] leading-relaxed text-ink">
                Hey there — drop a quick note via WhatsApp or Email, or connect
                directly below.
              </div>

              {/* Starter chips */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_STARTERS.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => setMessage(`Hi ${ME.name} — ${starter}.`)}
                    className="cursor-pointer rounded-full border border-hairline bg-canvas px-2.5 py-1 text-[11.5px] text-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    {starter}
                  </button>
                ))}
              </div>

              {/* Composer input */}
              <div>
                <label htmlFor="quick-ping-message" className="sr-only">
                  Your message
                </label>
                <textarea
                  id="quick-ping-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a quick note..."
                  className="w-full resize-none rounded-xl border border-hairline bg-canvas px-3 py-2 text-[13px] text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
                />
              </div>

              {/* Send actions */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={getWhatsAppUrl(composedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink px-3 py-2 text-[12px] font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  <FaWhatsapp className="h-3.5 w-3.5" />
                  WhatsApp
                </Link>
                <Link
                  href={getMailtoUrl(`Hello ${ME.name}`, composedMessage)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-hairline bg-canvas px-3 py-2 text-[12px] font-medium text-ink transition-colors hover:bg-surface"
                >
                  <HiOutlineMail className="h-3.5 w-3.5" />
                  Email
                </Link>
              </div>
            </div>

            {/* Footer links */}
            <div className="flex items-center justify-between border-t border-hairline bg-surface/50 px-4 py-2.5 text-[11.5px] text-muted">
              <span className="truncate font-mono">{ME.email}</span>
              <div className="flex items-center gap-2.5">
                <Link
                  href={ME.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-ink"
                >
                  <FaLinkedin className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={ME.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="transition-colors hover:text-ink"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={ME.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Medium"
                  className="transition-colors hover:text-ink"
                >
                  <FaMedium className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Say Hello"
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-ink px-4 py-2 text-[13px] font-medium text-canvas transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <span
          className="h-2 w-2 rounded-full bg-emerald-400"
          aria-hidden="true"
        />
        <HiOutlineChatAlt2 className="h-4 w-4" />
        <span>Say Hello</span>
      </button>
    </div>
  );
}
