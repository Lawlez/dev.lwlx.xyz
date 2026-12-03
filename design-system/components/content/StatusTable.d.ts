import * as React from 'react';
/** Mono data table for results/logs. FAIL rows render in signal pink; rows highlight blue on hover. */
export interface StatusTableProps {
  /** Header labels (11px, dim). Last column right-aligned. */
  columns: string[];
  /** CSS grid-template-columns, e.g. "64px minmax(0,1fr) 140px 90px". */
  widths?: string;
  /** Inner min-width; the table scrolls sideways below it. Default 520. */
  minWidth?: number;
  rows: { cells: React.ReactNode[]; fail?: boolean; note?: string }[];
}
export function StatusTable(props: StatusTableProps): JSX.Element;