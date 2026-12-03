/**
 * Latest-post feature band: 72px condensed title, subtitle, and a hex-encoded payload column.
 * @startingPoint section="Content" subtitle="Latest post feature" viewport="1200x240"
 */
export interface FeaturedPostProps {
  offset?: string;
  index: string;
  label?: string;
  /** DD.MM.YYYY */
  date?: string;
  title: string;
  subtitle?: string;
  /** Hex bytes shown above the payload. Line breaks via \n are not parsed — pass a node. */
  hex?: any;
  /** Plain-text decoding of the hex, e.g. "' OR 1=1;--". */
  payload?: string;
  onClick?: () => void;
}
export function FeaturedPost(props: FeaturedPostProps): JSX.Element;