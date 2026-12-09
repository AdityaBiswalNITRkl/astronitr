'use client';

import type { MouseEvent, ReactNode } from 'react';
import Reveal from '@/components/Reveal/Reveal';

const icon = (d: string[]) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    {d.map((p) => <path key={p} d={p} />)}
  </svg>
);

const PILLARS: { n: string; title: string; text: string; icon: ReactNode }[] = [
  {
    n: '01', title: 'Observe',
    text: 'Telescope sessions, astrophotography nights and live sky-watch events under the darkest skies we can find.',
    icon: icon(['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z']),
  },
  {
    n: '02', title: 'Learn',
    text: 'Workshops on astronomy, astrophysics, rocketry and data science — from beginner stargazing to research-grade analysis.',
    icon: icon(['M12 7v14', 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z']),
  },
  {
    n: '03', title: 'Build',
    text: 'Hands-on projects: radio telescopes, weather balloons, cube satellites and open-source space tech.',
    icon: icon(['M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z', 'M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z', 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0', 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5']),
  },
  {
    n: '04', title: 'Share',
    text: 'Outreach programs, blogs, newsletters and public talks that bring the cosmos closer to everyone.',
    icon: icon(['M4.9 19.1C1 15.2 1 8.8 4.9 4.9', 'M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5', 'M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0', 'M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5', 'M19.1 4.9C23 8.8 23 15.1 19.1 19']),
  },
];

function track(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function PillarsSection() {
  return (
    <section id="about" className="relative z-10 px-4 sm:px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="lp-eyebrow">What we do</p>
          <h2 className="lp-display lp-title">
            Look up. Then <span className="lp-grad">go further.</span>
          </h2>
          <p className="lp-sub mt-5 leading-relaxed">
            We are the official Astronomy &amp; Space Club of NIT Rourkela — a crew of students bound by one
            obsession: the universe.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 90}>
              <article className="lp-card h-full" onMouseMove={track}>
                <div className="flex items-center justify-between mb-8">
                  <div className="lp-icon">{p.icon}</div>
                  <span className="text-xs tracking-[0.25em]" style={{ color: 'rgba(255,255,255,.28)' }}>{p.n}</span>
                </div>
                <h3 className="lp-display text-2xl mb-3" style={{ color: 'var(--lp-fg)' }}>{p.title}</h3>
                <p className="text-sm leading-relaxed lp-sub">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
