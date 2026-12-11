import { useState } from 'react';
import { COLLECTION_ITEMS } from '../data/brandData';
import { JewelleryGallery } from './JewelleryGallery';
import { Lightbox } from './Lightbox';

export function CollectionSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="scroll-mt-20 md:scroll-mt-26 px-5 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-14 mb-12 sm:mb-16 border-b border-[var(--color-hairline)]">
          <div className="space-y-3">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[var(--color-gold)] font-medium">
              Curated Catalogue
            </p>
            <h2
              id="collection-heading"
              className="font-editorial text-[clamp(1.95rem,7.5vw,3.75rem)] tracking-tight text-[var(--color-text)]"
            >
              THE COLLECTION
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-sm leading-relaxed">
            Discover the artistry of timeless jewellery.
          </p>
        </div>

        <JewelleryGallery
          items={COLLECTION_ITEMS}
          onSelect={(index) => setActiveIndex(index)}
        />
      </div>

      <Lightbox
        items={COLLECTION_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </section>
  );
}
