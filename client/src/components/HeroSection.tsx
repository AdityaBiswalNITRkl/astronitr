import Link from 'next/link';

const Arrow = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
  </svg>
);

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-28 pb-28"
    >
      <div className="lp-hero-glow" aria-hidden />
      <div className="lp-orbits" aria-hidden>
        <span className="lp-ring r1"><i /></span>
        <span className="lp-ring r2"><i /></span>
        <span className="lp-ring r3"><i /></span>
      </div>
      <div className="lp-horizon" aria-hidden />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <span className="lp-badge lp-rise">
          <i className="lp-pulse" />
          Astronomy &amp; Astrophysics Club · NIT Rourkela
        </span>

        <h1
          className="lp-display lp-rise mt-8 mb-7 uppercase"
          style={{
            color: 'var(--lp-fg)',
            fontSize: 'clamp(2rem, 5.4vw, 4.8rem)',
            lineHeight: 1.08,
            letterSpacing: '0.02em',
            textWrap: 'balance',
            animationDelay: '120ms',
          }}
        >
          Look beyond.
          <br />
          <span className="lp-grad">Discover the universe.</span>
        </h1>

        <p
          className="lp-rise lp-sub max-w-xl text-base sm:text-lg leading-relaxed mb-11"
          style={{ animationDelay: '240ms' }}
        >
          Exploring the mysteries of the cosmos through astronomy, astrophysics, research, and curiosity.
        </p>

        <div className="lp-rise flex flex-col sm:flex-row items-center gap-4" style={{ animationDelay: '360ms' }}>
          <Link href="/about" className="lp-btn lp-btn-primary">
            Explore AstroNITR <Arrow />
          </Link>
          <Link href="/events" className="lp-btn lp-btn-ghost">
            Discover Our Events
          </Link>
        </div>
      </div>

      <div className="lp-cue" aria-hidden />
    </section>
  );
}
