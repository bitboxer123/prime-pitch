'use client';

import { useId } from 'react';
import { brand } from '@/config/brand';
import { colors } from '@/theme/tokens';
import classes from './BrandLogo.module.css';

/* ---------- Геометрия мяча (система координат 32 x 32) ---------- */
const CENTER = 16;
const BALL_RADIUS = 14;

/** Точки правильного пятиугольника: центр, радиус, угол первой вершины (в градусах) */
function pentagon(cx: number, cy: number, r: number, startDeg: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const angle = ((startDeg + i * 72) * Math.PI) / 180;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
  });
}

const toPoints = (points: readonly (readonly [number, number])[]) =>
  points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

// Центральная чёрная "заплатка"
const centerPatch = pentagon(CENTER, CENTER, 5, -90);

// 5 направлений от вершин центральной заплатки к краю мяча
const directions = [-90, -18, 54, 126, 198];

// Заплатки у края мяча: их центр за краем, видна только часть
const rimPatches = directions.map((deg) => {
  const angle = (deg * Math.PI) / 180;
  const cx = CENTER + 13.6 * Math.cos(angle);
  const cy = CENTER + 13.6 * Math.sin(angle);
  return pentagon(cx, cy, 4.6, deg + 180); // одна вершина смотрит в центр мяча
});

// Швы: от вершины центральной заплатки до вершины заплатки у края
const seams = directions.map((deg, i) => {
  const angle = (deg * Math.PI) / 180;
  const [x1, y1] = centerPatch[i];
  const x2 = CENTER + 9 * Math.cos(angle);
  const y2 = CENTER + 9 * Math.sin(angle);
  return { x1, y1, x2, y2 };
});

/** Знак: футбольный мяч в цветах темы с неоновым лаймовым кольцом. */
export function BallMark({ size = 32 }: { size?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `ball-clip-${id}`;
  const shadeId = `ball-shade-${id}`;

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={classes.mark}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={CENTER} cy={CENTER} r={BALL_RADIUS} />
        </clipPath>
        {/* Мягкий объём: светлее сверху-слева, темнее снизу-справа */}
        <radialGradient id={shadeId} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor={colors.text} />
          <stop offset="100%" stopColor={colors.textMuted} />
        </radialGradient>
      </defs>

      <circle cx={CENTER} cy={CENTER} r={BALL_RADIUS} fill={`url(#${shadeId})`} />

      <g clipPath={`url(#${clipId})`} fill={colors.bg}>
        <polygon points={toPoints(centerPatch)} />
        {rimPatches.map((patch, i) => (
          <polygon key={i} points={toPoints(patch)} />
        ))}
        {seams.map((seam, i) => (
          <line key={i} {...seam} stroke={colors.bg} strokeWidth="1.1" strokeLinecap="round" />
        ))}
      </g>

      {/* Кольцо цвета бренда */}
      <circle cx={CENTER} cy={CENTER} r={BALL_RADIUS + 1} fill="none" stroke={colors.primary} strokeWidth="1.2" />
    </svg>
  );
}

/** Логотип целиком: мяч + название. */
export function BrandLogo({ size = 30 }: { size?: number }) {
  return (
    <span className={classes.logo}>
      <BallMark size={size} />
      <span className={classes.name}>
        {brand.first}
        <span className={classes.accent}>{brand.second}</span>
      </span>
    </span>
  );
}
