import { Fragment } from 'react';

const BRAND_NAME_PATTERN = /(NP Jewels Limbdiwala|NP JEWELS LIMBDIWALA|NP Jewels|NP JEWELS|LIMBDIWALA)/g;

interface BrandNameHighlightProps {
  text: string;
}

/**
 * Highlights brand name occurrences in the unified antique gold token while leaving surrounding copy unchanged.
 */
export function BrandNameHighlight({ text }: BrandNameHighlightProps) {
  const parts = text.split(BRAND_NAME_PATTERN);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (index % 2 === 1) {
          return (
            <span key={index} className="text-[var(--brand-gold)] font-medium">
              {part}
            </span>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
