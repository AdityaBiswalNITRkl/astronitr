const WORDS = [
  'Stargazing', 'Astrophotography', 'Rocketry', 'Telescope Nights',
  'Astrophysics', 'Cube Satellites', 'Radio Astronomy', 'Space Tech',
];

export default function MarqueeStrip() {
  const row = WORDS.flatMap((w) => [<span key={w}>{w}</span>, <span key={w + '-d'} className="dot">✦</span>]);
  return (
    <div className="lp-marquee relative z-10" aria-hidden>
      <div className="lp-track">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}
