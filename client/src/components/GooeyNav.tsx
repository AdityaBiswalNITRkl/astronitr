'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

interface NavItem {
  label: string;
  href: string;
}

interface NavProps {
  items: NavItem[];
  /** index of the current page, -1 for none */
  activeIndex?: number;
}

/* Minimal nav: a soft pill glides to the hovered / active link. */
export default function GooeyNav({ items, activeIndex = -1 }: NavProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = useState(false);

  const target = hover ?? activeIndex;

  const measure = useCallback(() => {
    const li = target >= 0 ? (listRef.current?.children[target] as HTMLElement | undefined) : undefined;
    setBox(li ? { left: li.offsetLeft, width: li.offsetWidth } : null);
  }, [target]);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // avoid animating the pill in from the left on first paint
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <nav className="relative" onMouseLeave={() => setHover(null)}>
      <span
        aria-hidden
        className="absolute top-0 bottom-0 rounded-full"
        style={{
          left: box?.left ?? 0,
          width: box?.width ?? 0,
          opacity: box ? 1 : 0,
          background: 'rgba(255,255,255,0.07)',
          transition: ready
            ? 'left 0.35s cubic-bezier(0.32,0.72,0,1), width 0.35s cubic-bezier(0.32,0.72,0,1), opacity 0.2s'
            : 'none',
        }}
      />
      <ul ref={listRef} className="relative flex items-center list-none m-0 p-0">
        {items.map((item, i) => (
          <li key={item.href} onMouseEnter={() => setHover(i)}>
            <Link
              href={item.href}
              className="block px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200"
              style={{ color: i === target || i === activeIndex ? '#f8fafc' : '#94a3b8' }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
