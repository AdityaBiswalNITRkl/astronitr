'use client';

import { useCallback, useEffect, useState } from 'react';
import PageShell, { PageTitle } from '@/components/PageShell';
import { api, asArray, imageUrl } from '@/lib/api';
import { Spinner, EmptyState } from '@/components/ui';

type GalleryItem = { _id: string; title: string; description?: string; image: string };

const iconBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.12)',
  color: '#f8fafc',
};

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[] | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    api<GalleryItem[]>('/api/gallery')
      .then((d) => setItems(asArray<GalleryItem>(d)))
      .catch(() => setItems([]));
  }, []);

  const count = items?.length ?? 0;
  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActiveIndex((i) => (i === null || count === 0 ? i : (i + dir + count) % count)),
    [count]
  );

  // keyboard: Esc closes, arrows navigate; lock page scroll while open
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [activeIndex, close, step]);

  const active = items && activeIndex !== null ? items[activeIndex] : null;

  return (
    <PageShell>
      <PageTitle eyebrow="Captured Light" title="Photo Gallery" />

      {items === null ? (
        <Spinner label="Loading gallery" />
      ) : items.length === 0 ? (
        <EmptyState message="Gallery is empty — images coming soon" />
      ) : (
        <>
          <div className="max-w-6xl mx-auto columns-2 md:columns-3 gap-4">
            {items.map((g, i) => (
              <button
                key={g._id}
                onClick={() => setActiveIndex(i)}
                className="relative w-full rounded-xl overflow-hidden group block break-inside-avoid mb-4 text-left"
                style={{ border: '1px solid rgba(255,255,255,0.08)', background: '#10182a' }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl(g.image)}
                  alt={g.description || g.title}
                  loading="lazy"
                  className="w-full object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-3 pt-10 text-sm font-medium transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
                    color: '#f8fafc',
                  }}
                >
                  {g.title}
                </div>
              </button>
            ))}
          </div>

          {active && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              onClick={close}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
              style={{ background: 'rgba(0,0,0,0.94)', backdropFilter: 'blur(6px)' }}
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                style={iconBtn}
              >
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {count > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                    style={iconBtn}
                  >
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                    style={iconBtn}
                  >
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl(active.image)}
                  alt={active.description || active.title}
                  className="w-full max-h-[72vh] object-contain rounded-lg"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                />
                <div className="text-center mt-5">
                  <p className="font-display text-2xl sm:text-3xl" style={{ color: '#f8fafc' }}>
                    {active.title}
                  </p>
                  {active.description && (
                    <p className="text-sm mt-2 max-w-xl mx-auto" style={{ color: '#94a3b8' }}>
                      {active.description}
                    </p>
                  )}
                  <p className="text-[11px] tracking-[0.25em] mt-4" style={{ color: '#5d606a' }}>
                    {String((activeIndex ?? 0) + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </PageShell>
  );
}
