import Link from 'next/link';
import Image from 'next/image';

/* Fill these in — a link only shows if it has a value. */
const CONTACT = { email: '', phone: '' };
const SOCIALS: { label: string; href: string }[] = [
  { label: 'Instagram', href: '' },
  { label: 'LinkedIn', href: '' },
  { label: 'YouTube', href: '' },
  { label: 'X / Twitter', href: '' },
];

const EXPLORE = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blogs' },
  { label: 'Team', href: '/team' },
];
const CLUB = [
  { label: 'Join the club', href: '/register' },
  { label: 'Login', href: '/login' },
  { label: 'Newsletters', href: '/newsletters' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const socials = SOCIALS.filter((s) => s.href);
  return (
    <footer className="relative z-10 mt-auto px-4 sm:px-6 pt-16 pb-8" style={{ borderTop: '1px solid var(--lp-line)', background: 'rgba(5,7,17,0.7)' }}>
      <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="relative w-8 h-8">
              <Image src="/logo.png" alt="AstroNITR logo" fill sizes="32px" className="object-contain" style={{ filter: 'brightness(0) invert(1)' }} />
            </span>
            <span className="text-[13px] font-semibold tracking-[0.22em] uppercase" style={{ color: 'var(--lp-fg)' }}>AstroNITR</span>
          </Link>
          <p className="lp-sub text-sm leading-relaxed mt-5 max-w-xs">
            The official Astronomy &amp; Astrophysics Club of the National Institute of Technology Rourkela.
          </p>
        </div>

        <nav aria-label="Explore">
          <p className="lp-foot-h">Explore</p>
          <ul className="space-y-3">
            {EXPLORE.map((l) => (
              <li key={l.href}><Link href={l.href} className="lp-foot-link">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Club">
          <p className="lp-foot-h">Club</p>
          <ul className="space-y-3">
            {CLUB.map((l) => (
              <li key={l.href}><Link href={l.href} className="lp-foot-link">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="lp-foot-h">Find us</p>
          <address className="not-italic lp-sub text-sm leading-relaxed">
            NIT Rourkela
            <br />
            Rourkela, Odisha 769008, India
          </address>
          {CONTACT.email && <a href={`mailto:${CONTACT.email}`} className="lp-foot-link block mt-3">{CONTACT.email}</a>}
          {CONTACT.phone && <a href={`tel:${CONTACT.phone}`} className="lp-foot-link block mt-1">{CONTACT.phone}</a>}
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="lp-foot-link">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-14 pt-6 flex flex-col sm:flex-row gap-2 justify-between text-xs" style={{ borderTop: '1px solid var(--lp-line)', color: 'var(--lp-mut)' }}>
        <p>© {new Date().getFullYear()} AstroNITR · NIT Rourkela. All rights reserved.</p>
        <p>Made with curiosity under the same sky.</p>
      </div>
    </footer>
  );
}
