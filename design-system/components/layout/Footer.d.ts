import * as React from 'react';
/** Closing row labelled EOF. Home: copyright + handle. Article: prev / next post links. */
export interface FooterProps {
  label?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  borderTop?: boolean;
}
export function Footer(props: FooterProps): JSX.Element;