'use client';

import { useEffect, useState } from 'react';

// A Konark-style wheel used as a 24-hour sundial: 8 thick spokes, 3 hours each, midnight at the top.
// Hour: the shadow from the axle. Minute: beads on the rim light up as the hour fills. Second: a dot ticking on the rim.
const BEADS = Array.from({ length: 240 }, (_, i) => (i * 360) / 240);
const SPOKES = Array.from({ length: 16 }, (_, i) => i * 22.5);

function istNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { h: get('hour'), m: get('minute'), s: get('second') };
}

function doing(h: number) {
  if (h < 7) return 'Probably asleep.';
  if (h < 10) return 'Probably on the first chai, reading pull requests.';
  if (h < 13) return 'Probably writing code.';
  if (h < 14) return 'Probably at lunch.';
  if (h < 19) return 'Probably writing code.';
  return 'Probably in calls, overlapping with US mornings at Tech9.';
}

const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  // Rounded so server and client render identical attribute strings.
  return { x: Math.round(r * Math.cos(a) * 100) / 100, y: Math.round(r * Math.sin(a) * 100) / 100 };
};

export default function Sundial() {
  // null until mounted, so server and client markup match.
  const [now, setNow] = useState<{ h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    setNow(istNow());
    const id = setInterval(() => setNow(istNow()), 1000);
    return () => clearInterval(id);
  }, []);

  const angle = now ? ((now.h + now.m / 60) / 24) * 360 : 0;
  const lit = now ? Math.floor(((now.m * 60 + now.s) / 3600) * BEADS.length) : -1;
  const sec = now ? polar(198, now.s * 6) : null;
  const time = now ? `${String(now.h).padStart(2, '0')}:${String(now.m).padStart(2, '0')}` : '--:--';

  return (
    <figure className="sundial">
      <svg viewBox="-232 -232 464 464" role="img" aria-label={`Sundial showing ${time} in Bhubaneswar`}>
        <defs>
          <clipPath id="hub">
            <circle r="44" />
          </clipPath>
        </defs>

        <g className="dial">
          <circle r="198" className="rim" />
          <circle r="156" className="rim" />
          {BEADS.map((d, i) => {
            const p = polar(177, d);
            const big = i % 15 === 0;
            return (
              <circle
                key={d}
                cx={p.x}
                cy={p.y}
                r={i <= lit ? (big ? 3.6 : 2.2) : big ? 3 : 1.4}
                className={i <= lit ? 'bead lit' : 'bead'}
              />
            );
          })}
          {SPOKES.map((d, i) => {
            const thick = i % 2 === 0;
            const a = polar(54, d);
            const b = polar(156, d);
            const m = polar(108, d);
            return (
              <g key={d}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={thick ? 'spoke thick' : 'spoke'} />
                <circle cx={m.x} cy={m.y} r={thick ? 15 : 6} className="medallion" />
              </g>
            );
          })}
          {SPOKES.filter((_, i) => i % 2 === 0).map((d, i) => {
            const p = polar(217, d);
            return (
              <text key={d} x={p.x} y={p.y} className="hour" textAnchor="middle" dominantBaseline="central">
                {String(i * 3).padStart(2, '0')}
              </text>
            );
          })}
        </g>

        <g className="hand" style={{ transform: `rotate(${angle}deg)`, opacity: now ? 1 : 0 }}>
          <path d="M -11 -48 L -2.5 -190 L 2.5 -190 L 11 -48 Z" />
          <circle cy="-190" r="6" />
        </g>

        {sec && <circle cx={sec.x} cy={sec.y} r="4.5" className="tick" />}

        <circle r="50" className="axle" />
        <image
          href="/me.jpg"
          x="-44"
          y="-44"
          width="88"
          height="88"
          clipPath="url(#hub)"
          preserveAspectRatio="xMidYMid slice"
        />
      </svg>
      <figcaption>
        <strong>{time} in Bhubaneswar.</strong> {now ? doing(now.h) : ''}
        <span>
          The stone wheels at Konark, an hour down the road, are sundials. This one is too: the
          shadow marks the hour on a 24-hour wheel, the lit beads fill with the minutes, and the dot
          on the rim counts seconds.
        </span>
      </figcaption>
    </figure>
  );
}
