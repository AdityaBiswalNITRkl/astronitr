import Reveal from '@/components/Reveal';

const ITEMS = [
  { n: '01', t: 'Observe', d: 'Telescope sessions, astrophotography nights and live sky-watch events under the darkest skies we can find.' },
  { n: '02', t: 'Learn', d: 'Workshops on astronomy, astrophysics, rocketry and data science — from beginner stargazing to research-grade analysis.' },
  { n: '03', t: 'Build', d: 'Hands-on projects: radio telescopes, weather balloons, cube satellites and open-source space tech.' },
  { n: '04', t: 'Share', d: 'Outreach programs, blogs, newsletters and public talks that bring the cosmos closer to everyone.' },
];

export default function WhatWeDo() {
  return (
    <section className="relative z-10 px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-12 max-w-2xl">
          <p className="lp-eyebrow">What we do</p>
          <h2 className="lp-display lp-title">
            Look up. Then <span className="lp-grad">go further.</span>
          </h2>
        </Reveal>

        <div>
          {ITEMS.map((i, k) => (
            <Reveal key={i.n} delay={k * 70}>
              <article className="lp-row">
                <span className="lp-row-n">{i.n}</span>
                <h3 className="lp-display lp-row-t">{i.t}</h3>
                <p className="lp-row-d">{i.d}</p>
                <svg className="lp-row-arrow" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                </svg>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
