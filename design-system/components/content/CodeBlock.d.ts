/**
 * Code listing: filename/language header, line-number gutter, 3-color highlighting (pink keywords, blue-ink literals, dim comments).
 * @startingPoint section="Content" subtitle="Code listing with line gutter" viewport="700x300"
 */
export interface CodeBlockProps {
  filename?: string;
  language?: string;
  code: string;
  /** Lightweight keyword/string/comment highlighter. Default true. */
  highlight?: boolean;
  lineNumbers?: boolean;
}
export function CodeBlock(props: CodeBlockProps): JSX.Element;