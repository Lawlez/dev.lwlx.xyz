/**
 * Site header styled as a shell prompt: `$ xxd dev.lwlx.xyz/path` plus meta/link columns on the 6-col grid.
 * @startingPoint section="Layout" subtitle="xxd prompt header" viewport="1200x60"
 */
export interface TopBarProps {
  /** Gutter label, e.g. "0x0000" on home, post index "0x0014" on articles. */
  offset?: string;
  host?: string;
  /** Path after host, rendered in signal pink. Omit on home (host itself goes pink). */
  path?: string;
  /** Remaining columns. Home: 4 items; article: 3 items. Last item is right-aligned. */
  items?: { label: string; href?: string; onClick?: () => void }[];
}
export function TopBar(props: TopBarProps): JSX.Element;