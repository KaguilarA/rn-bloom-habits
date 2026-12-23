import type { ReactNode } from 'react';

/**
 * Presentation slots for the scrollable demo screen frame.
 */
export interface ShellProps {
  /**
   * Content supplied by the owning feature screen.
   */ children: ReactNode;
  /**
   * Brand/category line above the heading.
   */ eyebrow: string;
  /**
   * Main screen heading, including intentional line breaks.
   */ title: string;
  /**
   * Short explanation below the heading.
   */ subtitle: string;
}
