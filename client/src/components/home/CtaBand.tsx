import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function CtaBand() {
  return (
    <section className="relative z-10 px-4 sm:px-6 py-24">
      <Reveal className="max-w-5xl mx-auto">
        <div className="lp-cta">
          <p className="lp-eyebrow">Join us</p>
          <h2 className="lp-display lp-title max-w-2xl mx-auto">
            Ready to <span className="lp-grad">look up?</span>
          </h2>
          <p className="lp-sub mt-5 mb-9 max-w-xl mx-auto leading-relaxed">
            From beginner stargazing to building satellites — there is a place for your curiosity at AstroNITR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="lp-btn lp-btn-primary">Become a member</Link>
            <Link href="/contact" className="lp-btn lp-btn-ghost">Get in touch</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
