import React from 'react'

/**
 * Renders pre-processed HTML from the unified pipeline (lib/markdown.ts).
 * Styling lives in app/globals.css under `.ds-prose`: numbered section headings,
 * CodeBlock, PullQuote, Figure and StatusTable looks from the design system.
 */
export const Markdown: React.FC<{ html: string }> = ({ html }) => (
  <div className='ds-prose' dangerouslySetInnerHTML={{ __html: html }} />
)
