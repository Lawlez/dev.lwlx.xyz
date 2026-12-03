/** Image with mono caption ("fig.2 ─ …"). Square corners, 1px rule, no shadow. */
export interface FigureProps {
  src: string;
  alt?: string;
  /** e.g. "fig.2 ─ enhance2: edge detection" */
  caption?: string;
  height?: number | string;
  aspect?: string;
  bordered?: boolean;
}
export function Figure(props: FigureProps): JSX.Element;