import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { InstagramIcon } from './SocialIcons';

export function FollowSection() {
  return (
    <section
      aria-labelledby="follow-heading"
      className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[var(--color-hairline)] bg-[var(--color-surface-light)]/60"
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center space-y-5 reveal-item">
        <div className="w-11 h-11 rounded-full border border-[var(--color-gold-muted)] flex items-center justify-center text-[var(--color-text)]">
          <InstagramIcon className="w-5 h-5" />
        </div>

        <h2
          id="follow-heading"
          className="font-editorial text-[clamp(1.75rem,6.8vw,3rem)] tracking-tight text-[var(--color-text)]"
        >
          FOLLOW OUR JOURNEY
        </h2>

        <p className="text-xs tracking-[0.24em] uppercase text-[var(--color-gold)] font-medium">
          {BRAND_INFO.instagramHandle}
        </p>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--color-text-secondary)] max-w-md">
          Explore our latest CNC gold creations, vertical ornament designs, and studio showcases on
          our official Instagram.
        </p>

        <div className="pt-2">
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-[var(--color-text)] text-[var(--color-text)] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[var(--color-text)] hover:text-white transition-colors duration-300"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Follow on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
