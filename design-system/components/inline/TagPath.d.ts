/** Tags rendered as a lowercase slash path: "ml / privacy / research". Replaces pill tags. */
export interface TagPathProps {
  tags: string[] | string;
  separator?: string;
  color?: string;
}
export function TagPath(props: TagPathProps): JSX.Element;