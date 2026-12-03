import * as React from 'react';
/**
 * Square mono action. Intentional addition — the redesign has no button; links are text. Use for rare explicit actions (follow, copy, load more).
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** outline: hairline → blue fill on hover. signal: pink outline → pink fill. ghost: text only. */
  variant?: 'outline' | 'signal' | 'ghost';
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
}
export function Button(props: ButtonProps): JSX.Element;