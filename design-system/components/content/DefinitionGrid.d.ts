import * as React from 'react';
/** Term/definition cells on a 1px-gap hairline grid — acronyms, payloads, tools. */
export interface DefinitionGridProps {
  items: { term: string; desc: React.ReactNode }[];
  columns?: number;
}
export function DefinitionGrid(props: DefinitionGridProps): JSX.Element;