import * as React from 'react';
/**
 * Below 720px the gutter shrinks to 40px and 8-digit offsets shorten to 4.
 * The structural unit of every page: a 96px hex-offset gutter, a 1px rule, then content.
 * @startingPoint section="Layout" subtitle="Hex-offset gutter row" viewport="700x200"
 */
export interface GutterRowProps {
  /** Gutter label(s) — e.g. "00000080", "EOF", "fig.0". Array renders one per line. */
  offset?: React.ReactNode | React.ReactNode[];
  /** Content; may be a render fn receiving the hovered flag. */
  children?: React.ReactNode | ((hovered: boolean, narrow: boolean) => React.ReactNode);
  /** Enable blue highlighter fill on hover. */
  hover?: boolean;
  /** Render the whole row in --text-dim (off-topic / archived). */
  dim?: boolean;
  gutterPad?: string;
  pad?: string;
  gutterLineHeight?: number | string;
  borderBottom?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}
export function GutterRow(props: GutterRowProps): JSX.Element;