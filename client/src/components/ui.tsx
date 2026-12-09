'use client';

import type { CSSProperties, ReactNode } from 'react';

export const neonButton = (primary = true): CSSProperties => ({
  background: primary ? '#f8fafc' : 'transparent',
  border: primary ? '1px solid transparent' : '1px solid rgba(255,255,255,0.14)',
  color: primary ? '#050711' : '#f8fafc',
  fontWeight: 500,
  letterSpacing: '0.01em',
});

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div
        className="w-8 h-8 rounded-full animate-spin"
        style={{ border: '2px solid rgba(255,255,255,0.1)', borderTopColor: '#38bdf8' }}
      />
      {label && (
        <p className="text-xs tracking-[0.25em] uppercase" style={{ color: '#94a3b8' }}>
          {label}
        </p>
      )}
    </div>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center mb-14">
      <p className="text-xs font-medium tracking-[0.3em] uppercase mb-4" style={{ color: '#38bdf8' }}>
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl" style={{ color: '#f8fafc' }}>
        {title}
      </h2>
    </div>
  );
}

export const glassCard: CSSProperties = {
  background: 'rgba(255, 255, 255, 0.025)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  backdropFilter: 'blur(10px)',
  borderRadius: '1rem',
};

export const inputStyle: CSSProperties = {
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  color: '#f8fafc',
};

export function Alert({ kind, children }: { kind: 'error' | 'success'; children: ReactNode }) {
  return (
    <div
      className="rounded-lg px-4 py-3 text-sm"
      style={{
        border: `1px solid ${kind === 'error' ? 'rgba(255,110,110,0.35)' : 'rgba(56,189,248,0.35)'}`,
        background: kind === 'error' ? 'rgba(255,90,90,0.07)' : 'rgba(56,189,248,0.07)',
        color: kind === 'error' ? '#ffa8a8' : '#f0d3a0',
      }}
    >
      {children}
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-16 rounded-2xl" style={{ ...glassCard, borderStyle: 'dashed' }}>
      <p className="tracking-[0.2em] uppercase text-xs" style={{ color: '#94a3b8' }}>
        {message}
      </p>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-block text-[11px] font-medium tracking-[0.1em] uppercase rounded-full px-3 py-1"
      style={{
        border: '1px solid rgba(255,255,255,0.12)',
        color: '#94a3b8',
        background: 'rgba(255,255,255,0.03)',
      }}
    >
      {children}
    </span>
  );
}
