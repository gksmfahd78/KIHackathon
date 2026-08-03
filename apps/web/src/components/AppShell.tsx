import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

export function AppShell({ children, nav = false }: { children: ReactNode; nav?: boolean }) {
  return (
    <div className="app-stage">
      <main className={`app-shell ${nav ? 'app-shell--with-nav' : ''}`}>
        <div className="app-scroll">{children}</div>
        {nav && <BottomNav />}
      </main>
    </div>
  );
}
