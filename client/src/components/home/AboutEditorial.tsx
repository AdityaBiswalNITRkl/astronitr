import Reveal from '@/components/Reveal';

/* Mission / vision wording is a draft built from the club's existing copy — edit freely. */
export default function AboutEditorial() {
  return (
    <section id="about" className="relative z-10 px-4 sm:px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto lp-split">
        <Reveal>
          <figure className="lp-tile" style={{ aspectRatio: '4 / 5' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/showcase/moon.jpg" alt="Waxing gibbous Moon photographed by AstroNITR members" loading="lazy" />
            <figcaption><small>Shot from campus</small>The Moon, through our telescope</figcaption>
          </figure>
        </Reveal>

        <Reveal delay={120}>
          <p className="lp-eyebrow">Who we are</p>
          <h2 className="lp-display lp-title">
            A crew of students, bound by one obsession: <span className="lp-grad">the universe.</span>
          </h2>
          <p className="lp-sub mt-6 leading-relaxed max-w-xl">
            AstroNITR is the official Astronomy &amp; Space Club of NIT Rourkela. We are students, dreamers and
            builders united by curiosity about the cosmos — from backyard stargazing to cutting-edge space technology.
          </p>

          <div className="lp-mv">
            <div>
              <h3>Mission</h3>
              <p className="lp-sub text-sm leading-relaxed">
                To explore, learn, build and share the universe with everyone around us.
              </p>
            </div>
            <div>
              <h3>Vision</h3>
              <p className="lp-sub text-sm leading-relaxed">
                A campus where looking up is a habit, and curiosity about the cosmos is open to all.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
