// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';

interface PanelProps {
  title: string;
  children: ReactNode;
}

// One view inside the side panel or the trading panel. The panel's tabs name it on screen; the
// title is its accessible name.
export function Panel({ title, children }: PanelProps) {
  return (
    <section className="pane" aria-label={title}>
      <div className="pane-body">{children}</div>
    </section>
  );
}
