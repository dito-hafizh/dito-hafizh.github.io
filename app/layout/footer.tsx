import { ME } from '@/data';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="mt-16 border-t border-hairline pt-8 text-[13px] text-muted print:mt-8 print:pt-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          © <span suppressHydrationWarning>{currentYear}</span>{' '}
          <span className="font-medium text-ink">{ME.name}</span>
          {' · '}
          {ME.city}, {ME.country}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={ME.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-ink"
          >
            GitHub
          </Link>
          <Link
            href={ME.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-ink"
          >
            LinkedIn
          </Link>
          <Link
            href={ME.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-ink"
          >
            Medium
          </Link>
          <Link
            href={`mailto:${ME.email}`}
            className="editorial-link hover:text-ink"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
