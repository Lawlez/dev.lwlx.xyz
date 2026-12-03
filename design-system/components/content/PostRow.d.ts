/**
 * One post in the hex-indexed index list. Hover fills the row with the blue highlighter.
 * @startingPoint section="Content" subtitle="Indexed post list row" viewport="1200x80"
 */
export interface PostRowProps {
  /** Gutter offset, e.g. "00000090". */
  offset?: string;
  /** Hex post index, e.g. "0x14". */
  index: string;
  title: string;
  /** Rendered "a / b / c". */
  tags?: string[] | string;
  /** DD.MM.YY */
  date?: string;
  /** Outlined difficulty chip, e.g. "HARD". */
  badge?: string;
  /** Off-topic post: dimmed row, title behind a redaction bar until hover. */
  redacted?: boolean;
  onClick?: () => void;
}
export function PostRow(props: PostRowProps): JSX.Element;