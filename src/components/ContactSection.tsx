import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_IMAGES, BRAND_INFO } from '../data/brandData';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 md:scroll-mt-26 px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Direct Actions */}
          <div className="lg:col-span-5 space-y-6 reveal-item">
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[var(--color-gold)] font-medium">
                Trade &amp; Enquiries
              </p>
              <h2
                id="contact-heading"
                className="font-editorial text-[clamp(1.95rem,7.5vw,3.75rem)] tracking-tight text-[var(--color-text)]"
              >
                LET&apos;S CONNECT
              </h2>
            </div>

            <p className="text-[15px] sm:text-base leading-relaxed text-[var(--color-text-secondary)] max-w-md">
              For business enquiries, wholesale opportunities and further information, get in touch
              with us.
            </p>

            {/* Primary WhatsApp Community CTA + Subtle Instagram Option */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[var(--color-text)] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[var(--color-gold)] transition-colors duration-300"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Join WhatsApp Community</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-4 border border-[var(--color-hairline)] text-[var(--color-text)] text-xs tracking-[0.18em] uppercase font-medium hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors duration-200"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Structured Business Details */}
          <div className="lg:col-span-7 reveal-item">
            <div className="bg-[var(--color-surface-light)] p-7 sm:p-10 lg:p-12 border border-[var(--color-hairline)] space-y-8">
              <div className="pb-6 border-b border-[var(--color-hairline)] flex items-center gap-5 sm:gap-6">
                <img
                  src={BRAND_IMAGES.logo}
                  alt={BRAND_INFO.name}
                  loading="lazy"
                  width={532}
                  height={680}
                  className="h-16 sm:h-20 w-auto object-contain shrink-0"
                />
                <div>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--color-text-secondary)] mb-1.5">
                    Showroom &amp; Wholesale House
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl tracking-wide text-[var(--brand-gold)]">
                    {BRAND_INFO.name}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Address -> Google Maps */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--color-gold)] font-medium">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Address</span>
                  </div>
                  <a
                    href={BRAND_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block text-[15px] leading-relaxed text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {BRAND_INFO.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 mt-2 text-[11px] tracking-[0.18em] uppercase text-[var(--color-text-secondary)] group-hover:text-[var(--color-gold)]">
                      Open in Google Maps
                      <ArrowUpRight className="w-3 h-3" strokeWidth={1.6} />
                    </span>
                  </a>
                </div>

                {/* Direct Contact: Phone & Email */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--color-gold)] font-medium">
                      <Phone className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Telephone</span>
                    </div>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="inline-block text-lg font-editorial tracking-wide text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[var(--color-gold)] font-medium">
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Email</span>
                    </div>
                    <a
                      href={BRAND_INFO.emailHref}
                      className="inline-block text-[15px] text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors break-all"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
