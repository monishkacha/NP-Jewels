import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BRAND_IMAGES, BRAND_INFO, type CollectionItem } from '../data/brandData';

interface LightboxProps {
  items: CollectionItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native `closedby="any"`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  // Keyboard arrow navigation when lightbox is open
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onNavigate]);

  const handlePrevious = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % items.length);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="lightbox-title"
      className="lightbox-dialog"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
    >
      {currentItem && activeIndex !== null && (
        <div className="w-full bg-[var(--color-surface)] border border-[var(--color-hairline)] flex flex-col max-h-[90svh] overflow-hidden">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 sm:py-4 border-b border-[var(--color-hairline)]">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src={BRAND_IMAGES.logo}
                alt=""
                aria-hidden="true"
                width={28}
                height={36}
                className="h-7 sm:h-8 w-auto object-contain shrink-0"
              />
              <div className="flex items-baseline gap-3">
                <h1
                  id="lightbox-title"
                  className="font-editorial text-xl sm:text-2xl tracking-wide text-[var(--color-text)]"
                >
                  {currentItem.label}
                </h1>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-secondary)]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close gallery lightbox"
              className="w-11 h-11 -mr-2 flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 min-h-0 bg-[var(--color-surface-light)] flex items-center justify-center p-4 sm:p-8 lg:p-10">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous jewellery piece"
              className="hidden sm:flex absolute left-5 z-10 w-11 h-11 rounded-full bg-white/95 border border-[var(--color-hairline)] items-center justify-center text-[var(--color-text)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <img
              src={currentItem.src}
              alt={currentItem.alt}
              className="max-h-[60svh] sm:max-h-[66svh] w-auto max-w-full object-contain select-none"
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next jewellery piece"
              className="hidden sm:flex absolute right-5 z-10 w-11 h-11 rounded-full bg-white/95 border border-[var(--color-hairline)] items-center justify-center text-[var(--color-text)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Bottom Strip (touch controls on mobile, keyboard hint on desktop) */}
          <div className="px-4 sm:px-8 py-3 border-t border-[var(--color-hairline)] flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[var(--color-text-secondary)]">
            <span className="text-[var(--brand-gold)] font-medium">{BRAND_INFO.name}</span>
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous jewellery piece"
                className="w-11 h-11 rounded-full border border-[var(--color-hairline)] flex items-center justify-center text-[var(--color-text)] hover:border-[var(--color-gold)]"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next jewellery piece"
                className="w-11 h-11 rounded-full border border-[var(--color-hairline)] flex items-center justify-center text-[var(--color-text)] hover:border-[var(--color-gold)]"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
            <span className="hidden sm:inline">Use ← / → or Esc</span>
          </div>
        </div>
      )}
    </dialog>
  );
}
