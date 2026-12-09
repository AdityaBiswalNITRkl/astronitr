'use client';

import { ReactNode } from 'react';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6">{children}</main>
    </div>
  );
}

export function PageTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center mb-14">
      <p className="text-xs font-medium tracking-[0.3em] uppercase mb-4" style={{ color: '#38bdf8' }}>
        {eyebrow}
      </p>
      <h1 className="font-display text-5xl sm:text-6xl" style={{ color: '#f8fafc' }}>
        {title}
      </h1>
    </div>
  );
}
