'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import GooeyNav from '@/components/GooeyNav';
import { useAuth } from '@/context/AuthContext';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blogs' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];

const solid: React.CSSProperties = { background: '#f8fafc', color: '#050711' };
const ghost: React.CSSProperties = {
  border: '1px solid rgba(255,255,255,0.14)',
  color: '#f8fafc',
  background: 'transparent',
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const activeIndex = NAV_ITEMS.findIndex((i) => isActive(i.href));
  const filled = scrolled || menuOpen;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: filled ? 'rgba(5,7,17,0.72)' : 'transparent',
        backdropFilter: filled ? 'blur(16px) saturate(140%)' : 'none',
        WebkitBackdropFilter: filled ? 'blur(16px) saturate(140%)' : 'none',
        borderBottom: filled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="relative w-7 h-7">
            <Image
              src="/logo.png"
              alt="ASTRONITR Logo"
              fill
              sizes="28px"
              className="object-contain"
              style={{ filter: 'brightness(0) invert(1)', opacity: 0.92 }}
              priority
            />
          </div>
          <span className="text-[13px] font-semibold tracking-[0.22em] uppercase hidden sm:block" style={{ color: '#f8fafc' }}>
            AstroNITR
          </span>
        </Link>

        <div className="hidden md:flex items-center">
          <GooeyNav items={NAV_ITEMS} activeIndex={activeIndex} />
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="text-[13px] font-medium rounded-full px-4 py-2 transition-opacity hover:opacity-85"
                style={solid}
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  router.push('/');
                }}
                className="text-[13px] font-medium rounded-full px-4 py-2 transition-colors hover:bg-white/5"
                style={ghost}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="text-[13px] font-medium rounded-full px-5 py-2 transition-opacity hover:opacity-85"
              style={solid}
            >
              Join / Login
            </Link>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded-lg transition-colors hover:bg-white/5"
          style={{ color: '#f8fafc' }}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden px-6 pb-6 pt-2 flex flex-col">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-3 text-base"
              style={{
                color: isActive(item.href) ? '#f8fafc' : '#94a3b8',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-5 flex gap-3">
            {user ? (
              <>
                <Link href="/dashboard" className="flex-1 text-center text-sm font-medium rounded-full px-4 py-3" style={solid}>
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    router.push('/');
                  }}
                  className="flex-1 text-sm font-medium rounded-full px-4 py-3"
                  style={ghost}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="flex-1 text-center text-sm font-medium rounded-full px-4 py-3" style={solid}>
                Join / Login
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
