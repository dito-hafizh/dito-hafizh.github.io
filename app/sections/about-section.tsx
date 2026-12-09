'use client';

import { ME } from '@/data';
import AskMyCv from '@/ui/ask-my-cv';
import ProfilePic from '@/ui/profile-pic';
import Link from 'next/link';

export default function AboutSection() {
  const contactLinks = [
    { label: ME.email, href: `mailto:${ME.email}`, external: false },
    {
      label: ME.phone,
      href: `tel:${ME.phone.replace(/\s+/g, '')}`,
      external: false,
    },
    { label: 'GitHub', href: ME.github, external: true },
    { label: 'LinkedIn', href: ME.linkedin, external: true },
    { label: 'Medium', href: ME.medium, external: true },
  ];

  return (
    <section id="about" className="print-break-avoid">
      {/* Header Row: Avatar + Name/Role/Location */}
      <div className="flex items-center gap-5">
        <ProfilePic
          width={76}
          height={76}
          className="h-[72px] w-[72px] shrink-0 rounded-full border border-hairline object-cover sm:h-[76px] sm:w-[76px]"
        />
        <div className="min-w-0">
          <h1 className="text-[22px] leading-snug font-semibold tracking-tight text-ink sm:text-[24px]">
            {ME.name}
          </h1>
          <p className="text-[15px] text-muted">
            {ME.profession}
            <span className="mx-1.5 text-hairline">·</span>
            <span>
              {ME.city}, {ME.country}
            </span>
          </p>
        </div>
      </div>

      {/* Contact & Social Links */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted">
        {contactLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className="editorial-link inline-flex items-center gap-0.5 hover:text-ink"
          >
            <span>{item.label}</span>
            {item.external && (
              <span className="text-[11px] text-muted" aria-hidden="true">
                ↗
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* About / Bio Copy (Verbatim) */}
      <div className="mt-8">
        <h2 className="mb-2.5 text-[13px] font-medium text-ink">About</h2>
        <p className="text-[15px] leading-[1.65] text-muted">
          {ME.description}
        </p>

        {/* Interactive Ask My CV Prompt Pills */}
        <AskMyCv />
      </div>
    </section>
  );
}
