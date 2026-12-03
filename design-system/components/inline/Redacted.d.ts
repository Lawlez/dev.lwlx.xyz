import * as React from 'react';
/** Redaction bar that declassifies on hover. Signature brand interaction — max one per screen region. */
export interface RedactedProps {
  children?: React.ReactNode;
  /** Use the dark --ink-3 bar (for dimmed/off-topic rows). */
  dim?: boolean;
  /** Text color once revealed. Default signal pink. */
  revealColor?: string;
}
export function Redacted(props: RedactedProps): JSX.Element;