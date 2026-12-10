import type { ReactNode } from 'react';

/** Renders `code` spans inside a plain string. Content is trusted and local, so no HTML is injected. */
export function Text({ children }: { children: string }): ReactNode {
  return children.split('`').map((part, i) =>
    i % 2 === 1 ? <code key={i}>{part}</code> : part,
  );
}
