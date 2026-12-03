/** Article sidebar contents list: "// contents", zero-padded numbers, active item in heading + pink number. */
export interface TableOfContentsProps {
  /** Lowercase section labels. */
  items: string[];
  active?: number;
  onSelect?: (index: number) => void;
  title?: string;
  /** Collapse into a one-line [+] disclosure. Defaults to true below 720px. */
  collapsible?: boolean;
}
export function TableOfContents(props: TableOfContentsProps): JSX.Element;