// components/ui/AuraPainting.tsx
"use client";
import * as React from "react";

type Props = {
  c1?: string;
  c2?: string;
  textColor?: string;
  seed?: string;
  className?: string;
  breathing?: boolean;
};

function normalizeHex(hex?: string, fallback = "#ff6a00") {
  if (!hex) return fallback;
  let h = hex.trim().toLowerCase();
  if (h[0] !== "#") h = "#" + h;
  if (/^#([a-f0-9]{3})$/i.test(h)) {
    const [, a, b, c] = h.match(/^#([a-f0-9])([a-f0-9])([a-f0-9])$/i)!;
    h = `#${a}${a}${b}${b}${c}${c}`;
  }
  return /^#([a-f0-9]{6})$/i.test(h) ? h : fallback;
}

function hash32(str = "") {
  let s = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    s ^= str.charCodeAt(i);
    s = Math.imul(s, 16777619);
  }
  return () =>
    ((s = Math.imul(s ^ (s >>> 13), 1274126177) + 0x9e3779b9) >>> 0) /
    4294967295;
}

export default function AuraPainting({
  c1 = "#ff6a00",
  c2 = "#6ac5ff",
  textColor = "#0b0b0b",
  seed = "aura",
  className = "",
  breathing = true,
}: Props) {
  c1 = normalizeHex(c1);
  c2 = normalizeHex(c2);

  const rnd = React.useMemo(() => hash32(seed), [seed]);

  const blobs = React.useMemo(() => {
    const arr: { cx: number; cy: number; r: number; a: number }[] = [];
    for (let i = 0; i < 6; i++) {
      arr.push({
        cx: 0.18 + rnd() * 0.64,
        cy: 0.20 + rnd() * 0.52,
        r: 0.22 + rnd() * 0.35, // bigger blobs
        a: 0.38 + rnd() * 0.28, // stronger alpha
      });
    }
    return arr;
  }, [rnd]);

  const style: React.CSSProperties = {
    ...(breathing
      ? { animation: "aura-breathe 7s ease-in-out infinite" }
      : {}),
    transformOrigin: "50% 50%",
    mixBlendMode: "normal",
    isolation: "isolate",
  };

  const stop = (hex: string, a: number) => {
    const m =
      /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex) || [
        "",
        "ff",
        "ff",
        "ff",
      ];
    const r = parseInt(m[1], 16),
      g = parseInt(m[2], 16),
      b = parseInt(m[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 ${className}`}
      style={style}
    >
      {/* viewBox ensures consistent export size */}
      <svg
        viewBox="0 0 1000 700"
        className="block w-full h-full"
        shapeRendering="geometricPrecision"
      >
        <defs>
          <filter id="blur-30">
            <feGaussianBlur stdDeviation="30" />
          </filter>

          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={stop(c2, 1)} />
            <stop offset="60%" stopColor={stop(c2, 0.7)} />
            <stop offset="100%" stopColor={stop(c1, 0.12)} />
          </radialGradient>

          <radialGradient id="rimWarm" cx="55%" cy="48%" r="70%">
            <stop offset="0%" stopColor={stop(c1, 0)} />
            <stop offset="70%" stopColor={stop(c1, 0.55)} />
            <stop offset="100%" stopColor={stop(c1, 0)} />
          </radialGradient>

          <radialGradient id="rimCool" cx="45%" cy="52%" r="70%">
            <stop offset="0%" stopColor={stop(c2, 0)} />
            <stop offset="75%" stopColor={stop(c2, 0.55)} />
            <stop offset="100%" stopColor={stop(c2, 0)} />
          </radialGradient>
        </defs>

        {/* soft base tint so pastels don’t disappear */}
        <rect x="0" y="0" width="1000" height="700" fill={stop(c2, 0.15)} />

        {/* center glow */}
        <circle cx="500" cy="350" r="290" fill="url(#core)" />

        {/* field blobs */}
        {blobs.map((b, i) => (
          <circle
            key={i}
            cx={1000 * b.cx}
            cy={700 * b.cy}
            r={Math.min(360, 520 * b.r)}
            fill={i % 2 ? stop(c1, b.a) : stop(c2, b.a)}
            filter="url(#blur-30)"
          />
        ))}

        {/* vignettes */}
        <rect x="0" y="0" width="1000" height="700" fill="url(#rimWarm)" />
        <rect x="0" y="0" width="1000" height="700" fill="url(#rimCool)" />
      </svg>

      <style>{`
        @keyframes aura-breathe {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.025); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}