import * as React from 'react';
/**
 * Homepage masthead: 190px condensed uppercase title with a pink accent glyph, intro + hex-encoded tagline.
 * @startingPoint section="Layout" subtitle="Dev/Sec. Ops masthead" viewport="1200x420"
 */
export interface HeroProps {
  /** Title lines (uppercase is applied). */
  lines?: string[];
  /** Glyph appended to line 1 in signal pink. */
  accent?: string;
  intro?: React.ReactNode;
  /** Hex encoding of the tagline, e.g. "6465 762f 7365 632f …". */
  hex?: string;
  hexLabel?: string;
  offsets?: string[];
}
export function Hero(props: HeroProps): JSX.Element;