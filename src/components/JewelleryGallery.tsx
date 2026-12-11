import { BRAND_IMAGES, type CollectionItem } from '../data/brandData';

interface JewelleryGalleryProps {
  items: CollectionItem[];
  onSelect: (index: number) => void;
}

interface GalleryCardProps {
  item: CollectionItem;
  index: number;
  aspectClass: string;
  onSelect: (index: number) => void;
  className?: string;
}

function GalleryCard({
  item,
  index,
  aspectClass,
  onSelect,
  className = '',
}: GalleryCardProps) {
  return (
    <article className={`reveal-item ${className}`}>
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`Inspect ${item.label}`}
        className="jewellery-card group w-full text-left block focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
      >
        <div
          className={`w-full ${aspectClass} bg-[var(--color-surface-light)] overflow-hidden flex items-center justify-center p-2 sm:p-3`}
        >
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className="jewellery-card-img w-full h-full object-contain"
          />
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-4 border-b border-[var(--color-hairline)] pb-2.5">
          <div className="flex items-center gap-2.5">
            <img
              src={BRAND_IMAGES.logo}
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={20}
              height={26}
              className="h-5 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-200"
            />
            <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[var(--color-text)] font-medium">
              {item.label}
            </span>
          </div>
          <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--color-text-secondary)] group-hover:text-[var(--color-gold)] transition-colors duration-200">
            View
          </span>
        </div>
      </button>
    </article>
  );
}

export function JewelleryGallery({ items, onSelect }: JewelleryGalleryProps) {
  const row1Main = items[0];
  const row1Side = items.slice(1, 3);
  const row2Trio = items.slice(3, 6);
  const extraItems = items.slice(6);

  return (
    <div className="space-y-14 sm:space-y-20 lg:space-y-28">
      {/* Row 1: Asymmetric Opening Spread (1 Large Vertical + 2 Medium Stacked) */}
      {row1Main && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <GalleryCard
              item={row1Main}
              index={0}
              aspectClass="aspect-[3/4]"
              onSelect={onSelect}
            />
          </div>

          {row1Side.length > 0 && (
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-10 lg:gap-14 lg:pt-14">
              {row1Side.map((item, offset) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={1 + offset}
                  aspectClass="aspect-[4/5]"
                  onSelect={onSelect}
                  className={offset === 1 ? 'lg:w-[86%] lg:ml-auto' : ''}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Row 2: Staggered Editorial Triptych */}
      {row2Trio.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-10 items-start">
          {row2Trio.map((item, offset) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={3 + offset}
              aspectClass="aspect-[3/4]"
              onSelect={onSelect}
              className={offset === 1 ? 'lg:mt-14' : ''}
            />
          ))}
        </div>
      )}

      {/* Any Additional Items Added to Central Data Array */}
      {extraItems.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 items-start">
          {extraItems.map((item, offset) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={6 + offset}
              aspectClass="aspect-[3/4]"
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
