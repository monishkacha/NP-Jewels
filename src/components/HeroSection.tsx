import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BRAND_IMAGES, BRAND_INFO } from '../data/brandData';

export function HeroSection() {
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);
  const necklaceRef = useRef<HTMLSpanElement>(null);
  const leftCopyRef = useRef<HTMLDivElement>(null);
  const rightTopRef = useRef<HTMLSpanElement>(null);
  const rightBottomRef = useRef<HTMLDivElement>(null);
  const mobileMetaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const textColumns = [leftTextRef.current, rightTextRef.current].filter(
      (el): el is HTMLSpanElement => Boolean(el)
    );
    const necklace = necklaceRef.current;
    if (textColumns.length === 0 || !necklace) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        textColumns,
        { scale: 0.94, opacity: 0.15 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.35,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        necklace,
        { y: 14, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      const textTargets = [
        leftCopyRef.current,
        rightTopRef.current,
        rightBottomRef.current,
        mobileMetaRef.current,
      ].filter((el): el is HTMLElement => Boolean(el));

      if (textTargets.length > 0) {
        gsap.fromTo(
          textTargets,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: 0.22,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      aria-label="NP Jewels Limbdiwala Introduction"
      className="scroll-mt-20 md:scroll-mt-26 relative px-4 sm:px-8 lg:px-12 pt-3 sm:pt-5 md:pt-6 pb-12 md:pb-16 lg:pb-20"
    >
      {/* Mobile-only top EST. 1958 marker */}
      <div className="flex md:hidden justify-center mb-3">
        <span className="text-[10px] tracking-[0.24em] uppercase text-[var(--color-text-secondary)] font-medium">
          [ EST. {BRAND_INFO.established} ]
        </span>
      </div>

      {/* Desktop Top-Right EST. 1958 marker */}
      <div className="hidden md:flex justify-end mb-2">
        <span
          ref={rightTopRef}
          className="text-[11px] lg:text-xs tracking-[0.22em] uppercase text-[var(--color-text)] font-medium"
        >
          [ EST. {BRAND_INFO.established} ]
        </span>
      </div>

      {/* 3-Column Split Hero Layout: Desktop 40% / 20% / 40%, Mobile proportional split */}
      <div className="w-full max-w-[1380px] mx-auto">
        <h1
          aria-label="NP Jewels Limbdiwala"
          className="w-full grid grid-cols-[minmax(0,40fr)_minmax(0,22fr)_minmax(0,38fr)] md:grid-cols-[minmax(0,40fr)_minmax(0,20fr)_minmax(0,40fr)] items-center gap-x-2 sm:gap-x-3 md:gap-x-5 lg:gap-x-6 select-none"
        >
          {/* LEFT 40%: NP (Line 1) + JEWELS (Line 2), right-aligned toward mala */}
          <span
            ref={leftTextRef}
            data-hero-wordmark
            className="wordmark-hover-trigger flex flex-col items-end justify-center text-right cursor-default"
          >
            <span className="wordmark-hover-inner flex flex-col items-end leading-[0.86]">
              <span className="hero-display-wordmark block text-[clamp(2.25rem,9.8vw,9.15rem)] leading-[0.85] tracking-[0.025em] sm:tracking-[0.03em] md:tracking-[0.035em]">
                NP
              </span>
              <span className="hero-display-wordmark block text-[clamp(2.25rem,9.8vw,9.15rem)] leading-[0.85] tracking-[0.025em] sm:tracking-[0.03em] md:tracking-[0.035em] mt-1 sm:mt-1.5 md:mt-2">
                JEWELS
              </span>
            </span>
          </span>

          {/* CENTER 20% (Desktop) / 22% (Mobile): Complete 3-Layer Transparent Gold Mala */}
          <span
            ref={necklaceRef}
            data-hero-mala
            className="flex justify-center items-center w-full"
          >
            <img
              src={BRAND_IMAGES.heroMala}
              alt="NP Jewels Limbdiwala 3-layer textured gold bead necklace with diamond clasps"
              width={714}
              height={1246}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="hero-necklace-cutout w-full max-w-[125px] sm:max-w-[195px] md:max-w-[260px] h-auto max-h-[60svh] md:max-h-[66svh] object-contain select-none"
            />
          </span>

          {/* RIGHT 40%: LIMBDI (Line 1) + WALA (Line 2), left-aligned toward mala */}
          <span
            ref={rightTextRef}
            data-hero-wordmark
            className="wordmark-hover-trigger flex flex-col items-start justify-center text-left cursor-default"
          >
            <span className="wordmark-hover-inner flex flex-col items-start">
              <span className="hero-sub-wordmark block text-[clamp(0.92rem,2.6vw,2.35rem)] leading-[1.15] tracking-[0.26em] sm:tracking-[0.36em] md:tracking-[0.44em]">
                LIMBDI
              </span>
              <span className="hero-sub-wordmark block text-[clamp(0.92rem,2.6vw,2.35rem)] leading-[1.15] tracking-[0.26em] sm:tracking-[0.36em] md:tracking-[0.44em] mt-2 sm:mt-3 md:mt-4">
                WALA
              </span>
            </span>
          </span>
        </h1>

        {/* Desktop & Tablet Flanked Editorial Copy (Bottom Left & Bottom Right) */}
        <div className="hidden md:flex items-end justify-between gap-8 -mt-2 lg:-mt-4 relative z-20 pointer-events-none">
          <div ref={leftCopyRef} className="pointer-events-auto pb-1">
            <p className="text-[13px] lg:text-sm leading-relaxed text-[var(--color-text-secondary)] max-w-[240px]">
              {BRAND_INFO.heroEditorial}
            </p>
          </div>

          <div ref={rightBottomRef} className="pointer-events-auto text-right space-y-1.5 pb-1">
            <p className="font-editorial text-2xl lg:text-[28px] leading-[1.15] text-[var(--color-text)]">
              {BRAND_INFO.taglineLines[0]}
              <br />
              {BRAND_INFO.taglineLines[1]}
            </p>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--color-gold)]">
              {BRAND_INFO.description}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Supporting Copy & Tagline */}
      <div
        ref={mobileMetaRef}
        className="flex md:hidden flex-col items-center text-center mt-6 space-y-4 max-w-sm mx-auto px-2"
      >
        <p className="font-editorial text-[26px] leading-[1.18] text-[var(--color-text)]">
          {BRAND_INFO.taglineLines[0]}
          <br />
          {BRAND_INFO.taglineLines[1]}
        </p>
        <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--color-gold)]">
          {BRAND_INFO.description}
        </p>
        <p className="text-[13px] leading-relaxed text-[var(--color-text-secondary)] pt-1">
          {BRAND_INFO.heroEditorial}
        </p>
      </div>
    </section>
  );
}
