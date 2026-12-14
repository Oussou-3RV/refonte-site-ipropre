import type { ReactNode } from 'react';

// Recréé à chaque changement de page : d'où le léger fondu.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}
