import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_IMAGES, BRAND_INFO } from '../data/brandData';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

export interface NavItem {
  id: 'home' | 'collection' | 'about' | 'contact';
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'collection', label: 'Collection', href: '#collection' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<NavItem['id']>('home');
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds: NavItem['id'][] = ['home', 'collection', 'about', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavItem['id'];
          setActiveSection(id);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] }
    );

    observer.observe(sheet);

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

    const handleBackdropFallback = () => {
      if (supportsScrollTimeline || !sheet.offsetWidth) return;
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth));
      dialog.style.setProperty('--drawer-backdrop', String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', handleBackdropFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', handleBackdropFallback);
      }
    };
  }, []);

  const openDrawer = async () => {
    const dialog = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    dialog.showModal();
    setDrawerOpen(true);

    if (typeof CSS === 'undefined' || !CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    const dialog = drawerRef.current;
    if (!scroller || !dialog) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      setDrawerOpen(false);
      return;
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
    fromDrawer = false
  ) => {
    e.preventDefault();
    setActiveSection(item.id);
    if (fromDrawer) {
      const dialog = drawerRef.current;
      const scroller = scrollerRef.current;
      if (dialog?.open) {
        dialog.close();
      }
      if (scroller) {
        scroller.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      }
      setDrawerOpen(false);
    }
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white transition-colors duration-300 ${
          scrolled ? 'border-b border-[var(--color-hairline)]' : 'border-b border-transparent'
        }`}
      >
        <div className="px-4 sm:px-8 lg:px-12 h-16 sm:h-18 md:h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left side: Desktop minimal navigation / Mobile active indicator */}
          <div className="flex items-center justify-start">
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`text-[11px] xl:text-xs tracking-[0.18em] uppercase transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--color-text)] font-semibold'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] font-medium'
                    }`}
                  >
                    {isActive ? `[ ${item.label} ]` : item.label}
                  </a>
                );
              })}
            </nav>

            <a
              href="#home"
              onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
              className="lg:hidden text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-semibold text-[var(--color-text)] whitespace-nowrap"
            >
              [ {NAV_ITEMS.find((i) => i.id === activeSection)?.label ?? 'Home'} ]
            </a>
          </div>

          {/* Center: Light Gold Official NP Jewels Logo directly on white background */}
          <div className="flex items-center justify-center">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
              aria-label={`${BRAND_INFO.name} — Return to top`}
              className="inline-flex items-center justify-center bg-transparent border-0 shadow-none p-0 transition-opacity duration-200 hover:opacity-85"
            >
              <img
                src={BRAND_IMAGES.logo}
                alt={BRAND_INFO.name}
                width={696}
                height={639}
                className="h-10 sm:h-11 md:h-12 w-auto object-contain bg-transparent"
              />
            </a>
          </div>

          {/* Right side: Official Instagram & WhatsApp links + Mobile Drawer Trigger */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-4 md:gap-5">
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow NP Jewels on Instagram"
              className="p-1.5 text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors duration-200"
            >
              <InstagramIcon className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" />
            </a>

            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join NP Jewels WhatsApp Community"
              className="p-1.5 text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors duration-200"
            >
              <WhatsAppIcon className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" />
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden p-1.5 -mr-1.5 text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Swipeable Top-Layer Mobile / Tablet Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className="nav-drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <div className="nav-drawer-spacer" aria-hidden="true" />
          <nav ref={sheetRef} className="nav-drawer-sheet p-6 sm:p-8" aria-label="Mobile menu">
            <div className="flex items-center justify-between pb-6 border-b border-[var(--color-hairline)]">
              <img
                src={BRAND_IMAGES.logo}
                alt={BRAND_INFO.name}
                width={696}
                height={639}
                className="h-10 w-auto object-contain bg-transparent"
              />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="p-2 -mr-2 text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <ul className="py-10 flex flex-col gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item, true)}
                      className={`block text-2xl font-editorial tracking-wide transition-colors ${
                        isActive
                          ? 'text-[var(--color-text)] font-medium'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {isActive ? `[ ${item.label} ]` : item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="pt-6 border-t border-[var(--color-hairline)] space-y-4">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--color-text-secondary)]">
                {BRAND_INFO.tagline}
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
