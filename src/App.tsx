import { useEffect, useRef } from 'react';
import { BRAND_IMAGES } from './data/brandData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandTransition } from './components/BrandTransition';
import { CollectionSection } from './components/CollectionSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FollowSection } from './components/FollowSection';
import { Footer } from './components/Footer';

export function App() {
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = shellRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('.reveal-item'));
    if (targets.length === 0) return;

    root.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);

  return (
    <div ref={shellRef} className="page-shell">
      <div className="editorial-canvas">
        {/* Subtle fixed 4% official logo watermark behind all sections */}
        <div className="site-watermark-layer" aria-hidden="true">
          <img
            src={BRAND_IMAGES.logo}
            alt=""
            width={696}
            height={639}
            className="site-watermark-img"
          />
        </div>

        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <BrandTransition />
          <CollectionSection />
          <AboutSection />
          <ContactSection />
          <FollowSection />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
