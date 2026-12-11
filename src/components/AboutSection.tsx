import { BRAND_INFO } from '../data/brandData';
import { BrandNameHighlight } from './BrandNameHighlight';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 md:scroll-mt-26 relative px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36 bg-[var(--color-surface-light)] border-t border-b border-[var(--color-hairline)] overflow-hidden"
    >
      {/* Oversized Heritage Watermark "1958" */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-editorial font-normal text-[clamp(8rem,26vw,24rem)] leading-none text-[var(--color-text)]/[0.035] absolute -top-6 right-2 sm:right-8 lg:right-14 tracking-tight"
      >
        {BRAND_INFO.established}
      </span>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading */}
          <div className="lg:col-span-5 space-y-5 reveal-item">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[var(--color-gold)] font-medium">
              Our Heritage
            </p>
            <h2
              id="about-heading"
              className="font-editorial text-[clamp(1.85rem,7.2vw,3.75rem)] leading-[1.06] tracking-tight text-[var(--color-text)]"
            >
              FOUR GENERATIONS.
              <br />
              ONE LEGACY.
            </h2>
            <p className="font-editorial italic text-xl sm:text-2xl text-[var(--color-text-secondary)] pt-1">
              {BRAND_INFO.tagline}
            </p>
          </div>

          {/* Right Column: Company Story & Founder Tribute */}
          <div className="lg:col-span-7 space-y-6 reveal-item">
            <div className="space-y-5 text-[15px] sm:text-base leading-[1.85] text-[var(--color-text)]/90 max-w-2xl">
              {BRAND_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>
                  <BrandNameHighlight text={paragraph} />
                </p>
              ))}
            </div>

            <div className="pt-4 border-t border-[var(--color-hairline)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-[0.18em] uppercase text-[var(--color-text-secondary)]">
              <span>Founder: {BRAND_INFO.founder}</span>
              <span aria-hidden="true" className="text-[var(--color-gold)]">
                ·
              </span>
              <span>Rajkot, Gujarat</span>
            </div>
          </div>
        </div>

        {/* Three Highlighted Pillars */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[var(--color-hairline)] grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {BRAND_INFO.highlights.map((item) => (
            <div
              key={item.label}
              className="reveal-item space-y-2 md:border-l md:first:border-l-0 md:border-[var(--color-hairline)] md:pl-8 md:first:pl-0"
            >
              <p className="font-editorial text-3xl sm:text-4xl text-[var(--color-text)]">
                {item.value}
              </p>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--color-gold)] font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
