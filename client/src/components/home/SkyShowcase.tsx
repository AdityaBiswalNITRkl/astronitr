import Link from 'next/link';
import Reveal from '@/components/Reveal';

/* images live in client/public/showcase/ */
export default function SkyShowcase() {
  return (
    <section className="relative z-10 px-4 sm:px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="lp-eyebrow">Captured light</p>
          <h2 className="lp-display lp-title">
            Through <span className="lp-grad">our lenses.</span>
          </h2>
          <p className="lp-sub mt-5 leading-relaxed">Shot by club members from the NIT Rourkela campus.</p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[170px] sm:auto-rows-[210px]">
            <figure className="lp-tile col-span-2 row-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/showcase/moon.jpg" alt="Waxing gibbous Moon against a deep blue sky" loading="lazy" />
              <figcaption><small>The Moon</small>Gibbous Moon</figcaption>
            </figure>
            <figure className="lp-tile col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/showcase/jupiter.jpg" alt="Jupiter with its Galilean moons" loading="lazy" style={{ transform: 'scale(1.45)' }} />
              <figcaption><small>Planets</small>Jupiter &amp; its moons</figcaption>
            </figure>
            <figure className="lp-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/showcase/orion.jpg" alt="The Orion Nebula" loading="lazy" />
              <figcaption><small>Deep sky</small>Orion Nebula</figcaption>
            </figure>
            <figure className="lp-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/showcase/eclipse.jpg" alt="Copper-red Moon during a lunar eclipse" loading="lazy" />
              <figcaption><small>Events</small>Lunar eclipse</figcaption>
            </figure>
          </div>
        </Reveal>

        <Reveal className="text-center mt-10">
          <Link href="/gallery" className="lp-btn lp-btn-ghost">
            View full gallery
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
