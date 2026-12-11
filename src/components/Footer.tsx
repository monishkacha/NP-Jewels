import { BRAND_IMAGES, BRAND_INFO } from '../data/brandData';
import { BrandNameHighlight } from './BrandNameHighlight';
import { InstagramIcon } from './SocialIcons';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collection', href: '#collection' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="px-5 sm:px-8 lg:px-12 pt-14 pb-10 border-t border-[var(--color-hairline)] bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--color-hairline)] items-start">
          {/* Brand Logo & Statement */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-5">
              <img
                src={BRAND_IMAGES.logo}
                alt={BRAND_INFO.name}
                loading="lazy"
                width={532}
                height={680}
                className="h-16 sm:h-20 w-auto object-contain shrink-0"
              />
              <div>
                <p className="text-xs tracking-[0.22em] uppercase font-semibold text-[var(--brand-gold)]">
                  {BRAND_INFO.name}
                </p>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--color-text-secondary)] mt-0.5">
                  Est. {BRAND_INFO.established}
                </p>
              </div>
            </div>
            <p className="font-editorial text-xl text-[var(--color-text)]">
              {BRAND_INFO.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--color-text-secondary)]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs tracking-[0.16em] uppercase text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Instagram */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--color-text-secondary)]">
              Contact
            </p>
            <div className="space-y-2 text-[13px] text-[var(--color-text)] leading-relaxed">
              <p>{BRAND_INFO.addressLines.join(' ')}</p>
              <p>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="hover:text-[var(--color-gold)] transition-colors"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="mx-2 text-[var(--color-text-secondary)]">
                  ·
                </span>
                <a
                  href={BRAND_INFO.emailHref}
                  className="hover:text-[var(--color-gold)] transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>{BRAND_INFO.instagramHandle}</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.14em] uppercase text-[var(--color-text-secondary)]">
          <p>
            <BrandNameHighlight text={BRAND_INFO.copyright} />
          </p>
          <p>{BRAND_INFO.description}</p>
        </div>
      </div>
    </footer>
  );
}
