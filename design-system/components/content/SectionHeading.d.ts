import * as React from 'react';
/** Numbered article section heading: pink mono "01" + 40px condensed uppercase title. */
export interface SectionHeadingProps {
  /** Two-digit section number, e.g. "01". Matches the TableOfContents entry. */
  number?: string;
  children?: React.ReactNode;
  id?: string;
}
export function SectionHeading(props: SectionHeadingProps): JSX.Element;