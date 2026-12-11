import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_INFO } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

export function BrandTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const limbdiwalaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wordmark = wordmarkRef.current;
    const limbdiwala = limbdiwalaRef.current;
    const rule = ruleRef.current;
    const subtitle = subtitleRef.current;
    if (!section || !wordmark || !limbdiwala || !rule || !subtitle) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroWordmarks = document.querySelectorAll<HTMLElement>('[data-hero-wordmark]');
      const heroMala = document.querySelector<HTMLElement>('[data-hero-mala]');

      if (heroWordmarks.length > 0) {
        gsap.to(heroWordmarks, {
          yPercent: -10,
          scale: 0.94,
          opacity: 0.28,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 10%',
            scrub: 0.7,
          },
        });
      }

      if (heroMala) {
        gsap.to(heroMala, {
          y: -24,
          ease: 'none',
          immediateRender: false,
          onUpdate: () => {
            window.dispatchEvent(new Event('scroll'));
          },
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 10%',
            scrub: 0.7,
          },
        });
      }

      gsap.fromTo(
        wordmark,
        {
          y: 36,
          scale: 0.94,
          opacity: 0.22,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            end: 'top 32%',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        limbdiwala,
        { letterSpacing: '0.04em' },
        {
          letterSpacing: '-0.04em',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            end: 'top 32%',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            end: 'top 36%',
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        subtitle,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            end: 'top 34%',
            scrub: 0.65,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Heritage Brand Transition"
      className="relative px-4 sm:px-8 lg:px-12 py-14 sm:py-20 md:py-28 border-t border-b border-[var(--color-hairline)] bg-[var(--color-surface-light)]/55 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[var(--color-text-secondary)] mb-3 sm:mb-4">
          House of Patadia · Since {BRAND_INFO.established}
        </p>

        <div ref={wordmarkRef} className="w-full max-w-full min-w-0 flex flex-col items-center">
          <p className="font-ui font-medium uppercase tracking-[0.38em] sm:tracking-[0.44em] text-[clamp(1.1rem,2.4vw,2rem)] text-[var(--brand-gold)] mb-2.5 sm:mb-4">
            {BRAND_INFO.shortName}
          </p>

          <div
            ref={limbdiwalaRef}
            className="wordmark-hover-trigger transition-limbdiwala-wordmark w-full max-w-full min-w-0 text-center text-[clamp(1.85rem,9.6vw,10.25rem)] leading-[0.88] cursor-default"
          >
            <span className="wordmark-hover-inner max-w-full">{BRAND_INFO.heritageName}</span>
          </div>
        </div>

        <div
          ref={ruleRef}
          aria-hidden="true"
          className="w-24 sm:w-36 h-px bg-[var(--color-gold)] my-6 sm:my-8 origin-center"
        />

        <div ref={subtitleRef} className="space-y-1.5">
          <p className="font-editorial text-xl sm:text-2xl md:text-3xl text-[var(--color-text)] tracking-wide">
            {BRAND_INFO.description}
          </p>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--color-text-secondary)]">
            CNC Jewellery &amp; Vertical Ornaments
          </p>
        </div>
      </div>
    </section>
  );
}
