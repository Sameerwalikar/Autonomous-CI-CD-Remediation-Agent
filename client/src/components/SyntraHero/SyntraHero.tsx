import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import type {
  CSSProperties,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactElement,
  ReactNode,
  SVGProps,
} from 'react';
import {
  AnimatePresence,
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { MotionValue } from 'motion/react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  GitPullRequest,
  Layers,
  Menu,
  MousePointer2,
  Network,
  Play,
  ShieldCheck,
  Webhook,
  Workflow,
  X,
} from 'lucide-react';

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

const GITHUB_REPO_URL =
  'https://github.com/Sameerwalikar/Autonomous-CI-CD-Remediation-Agent';

// Isolated block stylesheet — all variables and utility overrides are scoped to .n3-root
// so they never leak into the existing dashboard or conflict with globals.css resets.
const BLOCK_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap');

.n3-root {
  --color-n3-page: #f8f7f3;
  --color-n3-ink: #171717;
  --color-n3-grey: #6e6a64;
  --color-n3-line: #d9d6d0;
  --color-n3-accent: #ff7a2f;
  --font-n3-sans: 'Onest', ui-sans-serif, system-ui, sans-serif;
  --n3-gutter: 20px;
  --n3-nav-space: 76px;
  font-family: var(--font-n3-sans);
  color: var(--color-n3-ink);
  background-color: var(--color-n3-page);
}

@media (min-width: 640px) {
  .n3-root {
    --n3-gutter: 32px;
  }
}

@media (min-width: 1024px) {
  .n3-root {
    --n3-gutter: 56px;
  }
}

.n3-root .n3-frame {
  padding-left: var(--n3-gutter);
  padding-right: var(--n3-gutter);
  margin-left: auto;
  margin-right: auto;
}

/* Explicit unlayered spacing helpers scoped to .n3-root so globals.css "* { margin: 0; padding: 0; }"
   never strips Tailwind @layer utilities spacing inside the landing page. */
.n3-root .n3-hero-grid {
  padding-top: 1.5rem;
  padding-bottom: 3rem;
}
@media (min-width: 1024px) {
  .n3-root .n3-hero-grid {
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
  }
}
.n3-root .n3-mt-7 { margin-top: 1.75rem; }
.n3-root .n3-mt-9 { margin-top: 2.25rem; }
.n3-root .n3-mt-12 { margin-top: 3rem; }
@media (min-width: 1024px) {
  .n3-root .n3-lg-mt-16 { margin-top: 4rem; }
}
.n3-root .n3-btn-primary {
  padding-left: 1.75rem;
  padding-right: 1.75rem;
}
.n3-root .n3-btn-secondary {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}
.n3-root .n3-nav-cta {
  padding-left: 1.35rem;
  padding-right: 1.35rem;
}
.n3-root .n3-nav-link {
  padding: 0.5rem 0.25rem;
}
.n3-root .n3-metric-item {
  padding-right: 0.75rem;
}
.n3-root .n3-metric-divider {
  padding-left: 1rem;
}
@media (min-width: 640px) {
  .n3-root .n3-metric-item {
    padding-right: 2rem;
  }
  .n3-root .n3-metric-divider {
    padding-left: 2rem;
  }
}

.n3-hero {
  min-height: calc(100dvh - var(--n3-nav-space));
}

@media (max-width: 1023px) {
  .n3-hero {
    min-height: 0;
  }
}

.n3-h1 {
  font-size: clamp(2.55rem, 1.15rem + 3.6vw, 4.4rem);
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.n3-bg {
  background:
    radial-gradient(ellipse 60% 70% at 74% 52%, rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0) 70%),
    radial-gradient(ellipse 40% 45% at 78% 58%, rgb(255 122 47 / 0.08) 0%, rgb(255 122 47 / 0) 70%),
    radial-gradient(ellipse 50% 40% at 100% 0%, rgb(233 230 223 / 0.7) 0%, rgb(233 230 223 / 0) 70%),
    var(--color-n3-page);
}

.n3-halo {
  border-radius: 9999px;
  background: radial-gradient(closest-side, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0));
}

.n3-floor,
.n3-floor-lit {
  --n3-floor-area: radial-gradient(ellipse 75% 80% at 72% 70%, #000 20%, transparent 100%);
  --n3-floor-edges:
    linear-gradient(to left, transparent 0%, #000 22%), linear-gradient(to top, transparent 0%, #000 28%);
  -webkit-mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  mask-image: var(--n3-floor-area), var(--n3-floor-edges);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}

.n3-floor {
  opacity: 0.35;
}

.n3-floor-spot {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 400ms ease;
  will-change: transform, opacity;
  -webkit-mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
}

.n3-floor-lit {
  position: absolute;
  top: 0;
  left: 0;
  will-change: transform;
}

[data-spot='on'] > .n3-floor-spot {
  opacity: 0.7;
}

@media (max-width: 1023px) {
  .n3-floor,
  .n3-floor-lit {
    --n3-floor-area: radial-gradient(ellipse 90% 60% at 50% 75%, #000 20%, transparent 100%);
  }
}

.n3-fade-edge {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 14%);
  mask-image: linear-gradient(to right, transparent 0%, #000 14%);
}

@media (max-width: 1023px) {
  .n3-fade-edge {
    -webkit-mask-image: none;
    mask-image: none;
  }
}

.n3-nav-bar {
  border-bottom: 1px solid transparent;
  transition:
    background-color 300ms ease,
    border-color 300ms ease;
}

.n3-nav-bar-scrolled {
  background-color: rgb(248 247 243 / 0.82);
  border-bottom-color: rgb(23 23 23 / 0.07);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.n3-flip {
  perspective: 600px;
}

.n3-flip-box {
  --d: 0.75em;
  display: inline-grid;
  transform-style: preserve-3d;
  transform: translateZ(calc(var(--d) * -1)) rotateX(0deg);
  transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
}

.n3-flip-face {
  grid-area: 1 / 1;
  display: inline-flex;
  height: 1.5em;
  align-items: center;
  justify-content: center;
  line-height: 1.5em;
  backface-visibility: hidden;
  transform: translateZ(var(--d));
}

.n3-flip-back {
  transform: rotateX(-90deg) translateZ(var(--d));
}

.n3-flip:hover .n3-flip-box,
.n3-flip:focus-visible .n3-flip-box {
  transform: translateZ(calc(var(--d) * -1)) rotateX(90deg);
}

@media (prefers-reduced-motion: reduce) {
  .n3-flip-box {
    transition: none;
  }

  .n3-flip:hover .n3-flip-box,
  .n3-flip:focus-visible .n3-flip-box {
    transform: translateZ(calc(var(--d) * -1));
  }
}

.n3-dot {
  box-shadow: 0 0 0 4px rgb(255 122 47 / 0.16);
}

.n3-rise {
  animation: n3-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.n3-drop {
  animation: n3-drop 600ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.n3-enter {
  animation: n3-enter 1100ms cubic-bezier(0.22, 1, 0.36, 1) 250ms backwards;
}

@keyframes n3-rise {
  from {
    opacity: 0;
    translate: 0 18px;
  }
}

@keyframes n3-drop {
  from {
    opacity: 0;
    translate: 0 -12px;
  }
}

@keyframes n3-enter {
  from {
    opacity: 0;
    scale: 0.97;
  }
}

@media (prefers-reduced-motion: reduce) {
  .n3-rise,
  .n3-drop,
  .n3-enter {
    animation: none;
  }
}

@keyframes n3-float {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(calc(var(--n3-float, 6) * -1px));
  }
}

.n3-float {
  animation: n3-float var(--n3-float-seconds, 6.5s) ease-in-out infinite alternate;
}

@keyframes n3-seam {
  from {
    opacity: 0.78;
  }
  to {
    opacity: 1;
  }
}

.n3-seam-pulse {
  animation: n3-seam 4.8s ease-in-out infinite alternate;
}

@media (prefers-reduced-motion: reduce) {
  .n3-float,
  .n3-seam-pulse {
    animation: none;
  }
}

.n3-root .n3-stage-card {
  border: 1px solid rgb(23 23 23 / 0.07);
  border-radius: 1.25em;
  background: rgb(255 255 255 / 0.86);
  padding: 0.85em 0.95em;
  box-shadow:
    0 1px 2px rgb(60 50 40 / 0.04),
    0 14px 34px -18px rgb(90 78 62 / 0.3),
    inset 0 1px 0 rgb(255 255 255 / 0.92);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  transition:
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.n3-root .n3-stage-card-lit {
  border-color: rgb(255 122 47 / 0.38);
  box-shadow:
    0 1px 2px rgb(60 50 40 / 0.04),
    0 18px 38px -18px rgb(255 122 47 / 0.42),
    inset 0 1px 0 rgb(255 255 255 / 0.92);
}

@container (max-width: 640px) {
  .n3-stage-apps {
    display: none;
  }
}

.n3-root .n3-section {
  padding-top: 5.5rem;
  padding-bottom: 5.5rem;
  border-top: 1px solid var(--color-n3-line);
}

.n3-root .n3-arch-card {
  border: 1px solid rgb(23 23 23 / 0.08);
  border-radius: 1.25rem;
  background: rgb(255 255 255 / 0.78);
  padding: 1.5rem;
  box-shadow:
    0 1px 2px rgb(60 50 40 / 0.03),
    0 12px 28px -18px rgb(90 78 62 / 0.22);
  transition:
    border-color 250ms ease,
    transform 250ms ease,
    box-shadow 250ms ease;
}

.n3-root .n3-arch-card:hover {
  border-color: rgb(255 122 47 / 0.42);
  transform: translateY(-2px);
  box-shadow:
    0 1px 2px rgb(60 50 40 / 0.04),
    0 18px 36px -18px rgb(255 122 47 / 0.28);
}

.n3-root .n3-arch-card-main {
  border-color: rgb(255 122 47 / 0.45);
  background: linear-gradient(180deg, rgb(255 255 255 / 0.95) 0%, rgb(255 247 242 / 0.9) 100%);
}
`;

// ───── Shared Isometric Geometry ─────
const ISO_X = 0.866;
const ISO_Y = 0.5;

const CX = 500;
const CY = 500;

const RING_FLATTEN = 0.57;
const RING_RX = [400, 530] as const;

type SlabType = {
  half: number;
  radius: number;
  top: number;
  depth: number;
};

const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 };
const SEAM_GAP = 9;
const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

type Point = [number, number];

const round = (n: number) => Math.round(n * 100) / 100;

const project = (x: number, y: number, cx = CX, cy = CY): Point => {
  return [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y];
};

const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half);
  const c = half - r;

  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270],
  ];

  const pts: Point[] = [];

  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
    }
  }

  return pts;
};

const toPath = (pts: Point[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);

  return toPath(
    footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy))
  );
};

const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

  const build = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0)
        out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };

  return [...build(pts), ...build([...pts].reverse())];
};

const bodyPath = (slab: SlabType, inset = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  const outline = footprint(half, radius);
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth));

  return toPath(hull([...upper, ...lower]));
};

const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const { half, top, depth } = slab;

  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top);
    return [x, y + depth * v];
  }

  const [x, y] = project(half, half - 2 * half * u, CX, top);
  return [x, y + depth * v];
};

const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

const ringPoint = (rx: number, angleDeg: number): Point => {
  const a = (angleDeg * Math.PI) / 180;
  return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))];
};

const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN;
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

// ───── Original AutoRemed Pipeline Circuit Mark (Replaces Syntra Brand Mark) ─────
// Four precision geometric circuit nodes interlocked around a central remediation core.
const NODE_PETAL =
  'M4 0H18A4 4 0 0 1 22 4V14A8 8 0 0 1 14 22H4A4 4 0 0 1 0 18V4A4 4 0 0 1 4 0Z';
const CORE_DIAMOND = 'M0 -7L7 0L0 7L-7 0Z';

const TURNS = [0, 90, 180, 270];
const OPACITY = [1, 0.88, 0.76, 0.88];

type PipelineGlyphProps = { fill: string; fades?: boolean; stroke?: string };

const PipelineGlyph = ({ fill, fades = false, stroke }: PipelineGlyphProps) => {
  return (
    <>
      {TURNS.map((turn, i) => (
        <path
          key={turn}
          d={NODE_PETAL}
          transform={`rotate(${turn}) translate(-25 -25)`}
          fill={fill}
          stroke={stroke}
          strokeWidth={stroke ? 0.6 : undefined}
          opacity={fades ? OPACITY[i] : 1}
        />
      ))}
      <path
        d={CORE_DIAMOND}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 0.6 : undefined}
      />
    </>
  );
};

// ───── Core Parts ─────
const ORANGE = '#FF7A2F';

type FaceProps = { slab: SlabType; side: 'left' | 'right'; u: number; v: number };

const FaceMark = ({
  slab,
  side,
  u,
  v,
  w,
  h,
  fill,
  glow,
}: FaceProps & { w: number; h: number; fill: string; glow?: boolean }) => {
  const [x, y] = facePoint(slab, side, u, v);

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          fill={fill}
          filter="url(#n3-blur-sm)"
          opacity="0.75"
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  );
};

type PanelLineProps = {
  slab: SlabType;
  side: 'left' | 'right';
  v: number;
  from?: number;
  to?: number;
};

const PanelLine = ({ slab, side, v, from = 0.14, to = 0.86 }: PanelLineProps) => {
  const [x1, y1] = facePoint(slab, side, from, v);
  const [x2, y2] = facePoint(slab, side, to, v);

  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#A7A298" strokeWidth="0.9" opacity="0.55" />;
};

type FastenerProps = { slab: SlabType; x: number; y: number };

const Fastener = ({ slab, x, y }: FastenerProps) => {
  const [px, py] = project(x, y, CX, slab.top);

  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r="6.5" fill="url(#n3-hole)" stroke="#C9C5BB" strokeWidth="1" />
    </g>
  );
};

const SlabBody = ({ slab }: { slab: SlabType }) => {
  return (
    <g>
      <path d={bodyPath(slab)} fill="url(#n3-side)" />
      <path d={bodyPath(slab)} fill="url(#n3-side-shade)" />
      <path d={bodyPath(slab)} fill="none" stroke="#CFCBC1" strokeWidth="1" opacity="0.85" />
    </g>
  );
};

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => {
  return (
    <g>
      <path d={topPath(slab)} fill="url(#n3-bevel)" stroke="#D9D6D0" strokeWidth="1" />
      <path d={topPath(slab, 4.5)} fill="url(#n3-top)" stroke="#fff" strokeWidth="1" opacity="1" />
      {groove !== undefined && (
        <path d={topPath(slab, groove)} fill="none" stroke="#DAD6CE" strokeWidth="1.2" />
      )}
    </g>
  );
};

const LOGO_SIDE = ['#B24C19', '#C3531C', '#D15A1F', '#DC6022', '#E46525', '#EA6A28'];
const LOGO_SCALE = 1.42;

const CoreLogo = ({ x, y }: { x: number; y: number }) => {
  const plane = (lift: number) =>
    `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`;
  const top = LOGO_SIDE.length;

  return (
    <g>
      <g transform={`${plane(0)} translate(2.4 2.4)`} opacity="0.22" filter="url(#n3-blur-sm)">
        <PipelineGlyph fill="#6E6556" />
      </g>
      {LOGO_SIDE.map((fill, k) => (
        <g key={fill} transform={plane(k)}>
          <PipelineGlyph fill={fill} />
        </g>
      ))}
      <g transform={plane(top)}>
        <rect
          x="-27"
          y="-27"
          width="54"
          height="54"
          fill="url(#n3-logo-top)"
          clipPath="url(#n3-mark-clip)"
        />
        <PipelineGlyph fill="none" stroke="#FFD3B4" />
      </g>
    </g>
  );
};

const CoreDefs = () => {
  return (
    <defs>
      <linearGradient id="n3-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#F3F1EB" />
        <stop offset="0.46" stopColor="#E9E6DF" />
        <stop offset="0.5" stopColor="#DAD6CD" />
        <stop offset="1" stopColor="#E3DFD7" />
      </linearGradient>
      <linearGradient id="n3-side-shade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.45" stopColor="#7C7566" stopOpacity="0" />
        <stop offset="1" stopColor="#7C7566" stopOpacity="0.16" />
      </linearGradient>
      <linearGradient id="n3-bevel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#E6E2DA" />
      </linearGradient>
      <linearGradient id="n3-top" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#F2EFE9" />
      </linearGradient>
      <linearGradient id="n3-inlay" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#EFEBE4" />
        <stop offset="1" stopColor="#FFFFFF" />
      </linearGradient>
      <linearGradient id="n3-seam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFC59F" />
        <stop offset="0.5" stopColor={ORANGE} />
        <stop offset="1" stopColor="#FFA470" />
      </linearGradient>
      <linearGradient id="n3-slot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5F5A52" />
        <stop offset="1" stopColor="#8E897F" />
      </linearGradient>
      <linearGradient id="n3-logo-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFB07C" />
        <stop offset="0.55" stopColor="#FF8442" />
        <stop offset="1" stopColor="#FF6E24" />
      </linearGradient>
      <clipPath id="n3-mark-clip">
        <PipelineGlyph fill="#000" />
      </clipPath>
      <radialGradient id="n3-hole" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#D9D5CC" />
        <stop offset="1" stopColor="#F3F1EB" />
      </radialGradient>
      <filter id="n3-blur-sm" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.5" />
      </filter>
      <filter id="n3-blur-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <filter id="n3-blur-spill" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
    </defs>
  );
};

// ───── Resting Core Object ─────
const SyntraCoreObject = (props: SVGProps<SVGSVGElement>) => {
  const seam: SlabType = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1,
  };

  const spillDy = BASE.top - MID.top;
  const [logoX, logoY] = [CX, CAP.top];

  return (
    <svg viewBox="0 0 1000 1000" role="img" aria-label="Autonomous CI/CD Remediation Engine Core" {...props}>
      <CoreDefs />

      <SlabBody slab={BASE} />
      <SlabTop slab={BASE} groove={10} />
      <PanelLine slab={BASE} side="left" v={0.3} />
      <PanelLine slab={BASE} side="right" v={0.3} />
      <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />

      <g className="n3-seam-pulse">
        <path d={topPath(MID, 4, CX, spillDy)} fill={ORANGE} opacity="0.24" filter="url(#n3-blur-spill)" />
        <path d={bodyPath(seam)} fill={ORANGE} opacity="0.6" filter="url(#n3-blur-glow)" />
      </g>
      <path d={bodyPath(seam)} fill="url(#n3-seam)" />

      <SlabBody slab={MID} />
      <SlabTop slab={MID} groove={11} />
      <PanelLine slab={MID} side="left" v={0.78} />
      <PanelLine slab={MID} side="right" v={0.78} />
      <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill="url(#n3-slot)" />
      <g className="n3-seam-pulse">
        <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill={ORANGE} glow />
      </g>

      <Fastener slab={MID} x={0} y={-MID.half + 28} />
      <Fastener slab={MID} x={-MID.half + 28} y={0} />
      <Fastener slab={MID} x={MID.half - 28} y={0} />
      <Fastener slab={MID} x={0} y={MID.half - 28} />

      <SlabBody slab={CAP} />
      <SlabTop slab={CAP} />
      <path d={topPath(CAP, 19)} fill="url(#n3-inlay)" stroke="#DDD9D1" strokeWidth="1.2" />
      <path d={topPath(CAP, 20.5)} fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />

      <CoreLogo x={logoX} y={logoY} />
    </svg>
  );
};

// ───── Contact Shadow ─────
const SyntraCoreShadow = (props: SVGProps<SVGSVGElement>) => {
  const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };

  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <filter id="n3-blur-lg" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id="n3-blur-md" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path d={topPath(floor, -14)} fill="#8A8377" opacity="0.2" filter="url(#n3-blur-lg)" />
      <path d={topPath(floor, 6)} fill="#5D574D" opacity="0.22" filter="url(#n3-blur-md)" />
    </svg>
  );
};

// ───── Depth Backdrop ─────
const NODES: [number, number][] = [
  [118, 132],
  [318, 82],
  [690, 96],
  [884, 188],
  [936, 470],
  [70, 512],
  [150, 858],
  [850, 846],
];

const SyntraDepthBackdrop = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <linearGradient id="n3-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <g fill="url(#n3-glass)" stroke="#E3E0D9" strokeWidth="1" opacity="0.35">
        <rect width="290" height="250" rx="22" transform="matrix(0.866 -0.5 0 1 232 300)" />
        <rect width="290" height="250" rx="22" transform="matrix(0.866 0.5 0 1 520 150)" />
      </g>

      <g fill="#fff" stroke="#CFCBC1" strokeWidth="1">
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity="0.85" />
        ))}
      </g>
    </svg>
  );
};

// ───── Configuration: Copy, Navigation, Metrics, Motion, and 5 DevOps Stages ─────
const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  eyebrow: 'AUTONOMOUS DEVOPS INTELLIGENCE',
  headline: 'Your CI fails.',
  accentLine: 'AI fixes it.',
  body: 'Detect broken builds, trace root causes using repository-aware intelligence, and generate safety-gated fixes automatically. Spend less time debugging pipelines and more time building.',
  primaryCta: 'Open Dashboard',
  secondaryCta: 'Explore Architecture',
};

const NAV_LINKS = [
  { label: 'Overview', href: '#top', external: false },
  { label: 'Architecture', href: '#architecture', external: false },
  { label: 'Capabilities', href: '#capabilities', external: false },
  { label: 'GitHub', href: GITHUB_REPO_URL, external: true },
] as const;

const METRICS = [
  { value: '3', label: 'Specialized LangGraph workflows', icon: 'workflows' },
  { value: '5', label: 'Architecture layers', icon: 'layers' },
  { value: '1024D', label: 'Local vector embeddings', icon: 'vectors' },
] as const;

const MOTION = {
  floatDistance: 10,
  floatSeconds: 6.5,
  tiltDegrees: 3.5,
  ringParallax: 12,
  backdropParallax: 5,
  orbitSeconds: [70, 95],
  orbitOpenOpacity: 0.15,
};

const ARTBOARD = 1000;

/**
 * Five animated architectural layers, bottom (index 0) to top (index 4).
 * Layer 03 (index 2) is the highlighted MAIN LAYER (AI Remediation Engine).
 */
const STAGES = [
  {
    title: 'GitHub CI/CD Events',
    items: ['Webhooks', 'Failures', 'Triggers'],
    apps: ['GitHub', 'Actions', 'Webhooks'],
    icon: 'events',
    side: 'right',
  },
  {
    title: 'Repository Intelligence',
    items: ['RSI', 'pgvector', 'Context'],
    apps: ['PostgreSQL', 'pgvector', 'FastEmbed'],
    icon: 'intelligence',
    side: 'left',
  },
  {
    title: 'AI Remediation Engine',
    items: ['DeepSeek', 'LangGraph', 'Diagnosis'],
    apps: ['DeepSeek', 'LangGraph', 'FastAPI'],
    side: 'right',
    main: true,
  },
  {
    title: 'Safety-Gated Repair',
    items: ['Validation', 'Review', 'GitHub MCP'],
    apps: ['SafetyGate', 'CodePatch', 'GitHubMCP'],
    icon: 'safety',
    side: 'left',
  },
  {
    title: 'Fix PR & Human Control',
    items: ['Pull Requests', 'Approvals', 'Monitoring'],
    apps: ['PullRequest', 'Approval', 'LiveSSE'],
    icon: 'control',
    side: 'right',
  },
] as const;

type Stage = (typeof STAGES)[number];

const isMain = (stage: Stage) => 'main' in stage && Boolean(stage.main);

const EXPLODE = {
  spring: { stiffness: 105, damping: 25, mass: 1 },
  gap: 94,
  aiLift: 12,
  topPlateY: 230,
  stagger: 0.05,
  scales: [0.63, 0.62, 0.7, 1.07, 1.06],
};

// edge + width = 29% on both sides, keeping exact connector geometry while giving titles clean room.
const STAGE_CARDS = {
  left: { edge: -3, width: 32 },
  right: { edge: -2, width: 31 },
  restInset: 10,
  outward: 2,
  beadSeconds: 1.6,
};

// ───── Explode Layout Geometry ─────
const PLATE_SLABS: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 },
];

const AI_PLATE = 2;

const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) =>
    EXPLODE.topPlateY +
    (PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
    (i === AI_PLATE ? EXPLODE.aiLift : 0)
);

const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);

const clamp = (v: number) => Math.min(1, Math.max(0, v));

const plateProgress = (i: number, p: number) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
  return clamp((p - delay) / (1 - delay));
};

const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p);
const plateScale = (i: number, p: number) => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);

const tipOffset = (i: number) => {
  const { half, radius } = PLATE_SLABS[i];
  return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
};

const tipX = (i: number, side: 'left' | 'right') =>
  CX + (side === 'right' ? 1 : -1) * tipOffset(i);

const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;

// ───── Exploded Core SVG ─────
const SKIRT = [0, 4, 0, 10, 10];

type PlateProps = {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
};

const Plate = ({ index, progress, children }: PlateProps) => {
  const y = useTransform(progress, (v) => plateY(index, v));
  const scale = useTransform(progress, (v) => plateScale(index, v));
  const apart = useTransform(progress, (v) => plateProgress(index, v));
  const shadow = useTransform(apart, (v) => v * 0.16);

  const slab = PLATE_SLABS[index];
  const skirt = SKIRT[index];

  return (
    <m.g style={{ y, scale }}>
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, CX, slab.depth + 34)}
          fill="#6E6556"
          filter="url(#n3-blur-spill)"
          style={{ opacity: shadow }}
        />
      )}
      {skirt > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }} />
        </m.g>
      )}
      {children}
    </m.g>
  );
};

type PlateNumberProps = { slab: SlabType; n: number; main?: boolean };

const PlateNumber = ({ slab, n, main = false }: PlateNumberProps) => {
  const k = slab.half * 0.56;
  const [x, y] = project(k, k, CX, slab.top);
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
  const label = String(n).padStart(2, '0');

  const text = {
    textAnchor: 'middle' as const,
    dominantBaseline: 'central' as const,
    fontSize: 25,
    fontWeight: 500,
    letterSpacing: 2.5,
  };

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text {...text} transform={`translate(0 0.9) ${plane}`} fill="#FFFFFF" opacity="0.95">
        {label}
      </text>
      <text {...text} transform={plane} fill={main ? '#FF8C4D' : '#CBC6BC'}>
        {label}
      </text>
    </g>
  );
};

const AiEmphasis = ({ progress }: { progress: MotionValue<number> }) => {
  const on = useTransform(progress, (v) => clamp((v - 0.5) / 0.4));
  const rim = useTransform(on, (v) => v * 0.9);
  const halo = useTransform(on, (v) => v * 0.55);
  const spill = useTransform(halo, (v) => v * 0.35);

  return (
    <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <m.circle r="86" fill={ORANGE} filter="url(#n3-blur-spill)" style={{ opacity: spill }} />
      <m.circle r="56" fill="none" stroke={ORANGE} strokeWidth="1.4" style={{ opacity: rim }} />
      <m.circle
        r="38"
        fill="none"
        stroke={ORANGE}
        strokeWidth="1"
        strokeDasharray="3 6"
        style={{ opacity: halo }}
      />
      <m.circle r="9" fill={ORANGE} style={{ opacity: rim }} />
    </g>
  );
};

type SyntraExplodedCoreProps = SVGProps<SVGSVGElement> & { progress: MotionValue<number> };

const SyntraExplodedCore = ({ progress, ...props }: SyntraExplodedCoreProps) => {
  const strongGlow = useTransform(progress, (v) => clamp((v - 0.4) / 0.5) * 0.6);
  const seam = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1,
  };

  const inlay = (slab: (typeof PLATE_SLABS)[number]) => (
    <>
      <path d={topPath(slab, 19)} fill="url(#n3-inlay)" stroke="#DDD9D1" strokeWidth="1.2" />
      <path d={topPath(slab, 20.5)} fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />
    </>
  );

  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <CoreDefs />

      <Plate index={0} progress={progress}>
        <SlabBody slab={PLATE_SLABS[0]} />
        <SlabTop slab={PLATE_SLABS[0]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[0]} n={1} />
        <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      </Plate>

      <Plate index={1} progress={progress}>
        <SlabBody slab={PLATE_SLABS[1]} />
        <SlabTop slab={PLATE_SLABS[1]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[1]} n={2} />
        <PanelLine slab={BASE} side="left" v={0.3} />
        <PanelLine slab={BASE} side="right" v={0.3} />
      </Plate>

      <Plate index={AI_PLATE} progress={progress}>
        <g className="n3-seam-pulse">
          <path
            d={topPath(MID, 4, CX, BASE.top - MID.top)}
            fill={ORANGE}
            opacity="0.24"
            filter="url(#n3-blur-spill)"
          />
          <path d={bodyPath(seam)} fill={ORANGE} opacity="0.6" filter="url(#n3-blur-glow)" />
        </g>
        <m.path d={bodyPath(seam)} fill={ORANGE} filter="url(#n3-blur-glow)" style={{ opacity: strongGlow }} />
        <path d={bodyPath(seam)} fill="url(#n3-seam)" />
        <SlabBody slab={MID} />
        <SlabTop slab={MID} groove={11} />
        <PlateNumber slab={MID} n={3} main />
        <PanelLine slab={MID} side="left" v={0.78} />
        <PanelLine slab={MID} side="right" v={0.78} />
        <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill="url(#n3-slot)" />
        <g className="n3-seam-pulse">
          <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill={ORANGE} glow />
        </g>
        <Fastener slab={MID} x={0} y={-MID.half + 28} />
        <Fastener slab={MID} x={-MID.half + 28} y={0} />
        <Fastener slab={MID} x={MID.half - 28} y={0} />
        <Fastener slab={MID} x={0} y={MID.half - 28} />
        <AiEmphasis progress={progress} />
      </Plate>

      <Plate index={3} progress={progress}>
        <SlabBody slab={PLATE_SLABS[3]} />
        <SlabTop slab={PLATE_SLABS[3]} />
        {inlay(PLATE_SLABS[3])}
        <PlateNumber slab={PLATE_SLABS[3]} n={4} />
      </Plate>

      <Plate index={4} progress={progress}>
        <SlabBody slab={PLATE_SLABS[4]} />
        <SlabTop slab={PLATE_SLABS[4]} />
        {inlay(CAP)}
        <CoreLogo x={CX} y={CAP.top} />
      </Plate>
    </svg>
  );
};

// ───── Orbital System & Crystal Particles ─────
const SyntraOrbitalSystem = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <g fill="none" stroke="#D9D6D0" strokeWidth="1">
        <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity="0.8" />
        <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity="0.65" />
      </g>
    </svg>
  );
};

type NodeType = { ring: 0 | 1; angle: number; size: number };

const ORBIT_NODES: NodeType[] = [
  { ring: 0, angle: 20, size: 7 },
  { ring: 0, angle: 110, size: 5.5 },
  { ring: 0, angle: 200, size: 8 },
  { ring: 0, angle: 290, size: 6 },
  { ring: 1, angle: 60, size: 6 },
  { ring: 1, angle: 132, size: 8 },
  { ring: 1, angle: 204, size: 5.5 },
  { ring: 1, angle: 276, size: 7 },
  { ring: 1, angle: 348, size: 6.5 },
];

const Crystal = ({ size }: { size: number }) => {
  return (
    <g filter="url(#n3-crystal-shadow)">
      <circle r={size * 1.55} fill="url(#n3-crystal-halo)" />
      <circle r={size} fill="url(#n3-crystal-body)" />
      <circle r={size} fill="url(#n3-crystal-refract)" />
      <circle r={size - 0.5} fill="none" stroke="url(#n3-crystal-rim)" strokeWidth="1" />
      <ellipse
        cx={-size * 0.32}
        cy={-size * 0.4}
        rx={size * 0.36}
        ry={size * 0.2}
        transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
        fill="#FFFFFF"
        opacity="0.95"
      />
      <circle cx={size * 0.34} cy={-size * 0.5} r={Math.max(0.7, size * 0.07)} fill="#FFFFFF" opacity="0.85" />
    </g>
  );
};

type SyntraParticlesProps = SVGProps<SVGSVGElement> & {
  half: 'back' | 'front';
  animate: boolean;
  paused?: boolean;
};

const SyntraParticles = ({ half, animate, paused = false, ...props }: SyntraParticlesProps) => {
  const ref = useRef<SVGSVGElement>(null);
  const clipId = `n3-clip-${half}`;

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  return (
    <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <clipPath id={clipId}>
          {half === 'back' ? (
            <rect x="-200" y="-200" width="1400" height={CY + 200} />
          ) : (
            <rect x="-200" y={CY} width="1400" height="700" />
          )}
        </clipPath>
        <linearGradient id="n3-crystal-body" x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#FFE7D8" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#FFA56E" stopOpacity="0.88" />
          <stop offset="1" stopColor="#F2661F" stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id="n3-crystal-refract" cx="0.6" cy="0.78" r="0.45">
          <stop offset="0" stopColor="#FFF4EC" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF4EC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="n3-crystal-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#C94F12" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="n3-crystal-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.5" stopColor="#FF7A2F" stopOpacity="0.12" />
          <stop offset="1" stopColor="#FF7A2F" stopOpacity="0" />
        </radialGradient>
        <filter id="n3-crystal-shadow" x="-80%" y="-80%" width="260%" height="260%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#9A4A1E" floodOpacity="0.25" />
        </filter>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {ORBIT_NODES.map((node, i) => {
          const rx = RING_RX[node.ring];
          const [x, y] = ringPoint(rx, node.angle);
          const dur = MOTION.orbitSeconds[node.ring];
          const reverse = node.ring === 1;
          const start = node.angle / 360;
          const begin = -dur * (reverse ? 1 - start : start);

          return (
            <g key={i} transform={animate ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <Crystal size={node.size} />
              {animate && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                  path={ringPath(rx)}
                  {...(reverse && { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' })}
                />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

// ───── Technical Backdrop ─────
const DOTS = Array.from({ length: 26 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180;
  const r = 160 + ((i * 53) % 340);

  return [
    round(CX + r * Math.cos(a) * 1.02),
    round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6),
    0.8 + (i % 3) * 0.5,
  ] as const;
});

const SyntraTechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <linearGradient id="n3-axis-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9C5BC" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C9C5BC" stopOpacity="0.45" />
          <stop offset="1" stopColor="#C9C5BC" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="n3-axis-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C9C5BC" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C9C5BC" stopOpacity="0.7" />
          <stop offset="1" stopColor="#C9C5BC" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x={CX - 0.5} y="110" width="1" height="780" fill="url(#n3-axis-v)" />
      <rect x="70" y={CY - 0.5} width="860" height="1" fill="url(#n3-axis-h)" />

      <g fill="#C9C5BC">
        {DOTS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.12} />
        ))}
      </g>

      <g stroke="#C9C5BC" strokeWidth="1" opacity="0.5">
        {(
          [
            [212, 292],
            [790, 690],
            [860, 430],
            [150, 560],
          ] as const
        ).map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
        ))}
      </g>
    </svg>
  );
};

// ───── Verified Project Technology Logos (Zero Fake / Unrelated SaaS Logos) ─────
const GithubLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 256 250" aria-hidden {...props}>
    <path
      fill="#161614"
      d="M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.71-16.242 1.24-33.874c0 0 10.749-3.44 35.21 13.121c10.21-2.836 21.16-4.258 32.038-4.307c10.878.049 21.837 1.47 32.066 4.307c24.431-16.56 35.165-13.12 35.165-13.12c6.967 17.63 2.584 30.65 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.91-.148 35.126c0 3.407 2.304 7.398 8.792 6.14C219.37 232.5 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0"
    />
  </svg>
);

const GithubActionsLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="6" cy="6" r="2.6" stroke="#2088FF" strokeWidth="2" />
    <circle cx="18" cy="6" r="2.6" stroke="#2088FF" strokeWidth="2" />
    <circle cx="12" cy="18" r="2.6" stroke="#FF7A2F" strokeWidth="2" />
    <path d="M8.5 6H15.5M7.5 8.2L10.8 15.6M16.5 8.2L13.2 15.6" stroke="#2088FF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const WebhookLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path
      d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"
      stroke="#171717"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"
      stroke="#FF7A2F"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"
      stroke="#171717"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const PostgresLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" stroke="#336791" strokeWidth="1.9" />
    <path d="M4.5 5.5V12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" stroke="#336791" strokeWidth="1.9" />
    <path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" stroke="#336791" strokeWidth="1.9" />
  </svg>
);

const PgvectorLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" stroke="#FF7A2F" strokeWidth="1.8" />
    <path d="M12 2.5V12M12 12L20.5 7.2M12 12L3.5 7.2M12 12V21.5" stroke="#171717" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="2.2" fill="#FF7A2F" />
  </svg>
);

const FastEmbedLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <rect x="3" y="3" width="18" height="18" rx="4.5" stroke="#171717" strokeWidth="1.8" />
    <path d="M13 6.5L8.5 13h4l-1.5 4.5L15.5 11h-4L13 6.5Z" fill="#FF7A2F" />
  </svg>
);

const DeepSeekLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="12" cy="12" r="9" fill="#4D6BFE" fillOpacity="0.14" stroke="#4D6BFE" strokeWidth="1.8" />
    <path
      d="M7.5 13.5c1.2-2.8 3.8-4.5 7-4.5 1.4 0 2.6.4 3.5 1.1-1.1 3.4-3.7 5.9-7.2 5.9-1.3 0-2.4-.4-3.3-1.1"
      stroke="#4D6BFE"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="14.2" cy="11.2" r="1.25" fill="#4D6BFE" />
  </svg>
);

const LangGraphLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="6" cy="12" r="2.4" fill="#FF7A2F" />
    <circle cx="12" cy="5.5" r="2.2" stroke="#171717" strokeWidth="1.8" />
    <circle cx="12" cy="18.5" r="2.2" stroke="#171717" strokeWidth="1.8" />
    <circle cx="18.5" cy="12" r="2.4" fill="#171717" />
    <path d="M8 10.5L10.3 7.2M8 13.5L10.3 16.8M14 7.2L16.6 10.4M14 16.8L16.6 13.6" stroke="#171717" strokeWidth="1.6" />
  </svg>
);

const FastApiLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="12" cy="12" r="9.2" fill="#009688" fillOpacity="0.14" stroke="#009688" strokeWidth="1.8" />
    <path d="M12.8 6.2L8.4 13h3.4l-.8 4.8L15.6 11h-3.4l.6-4.8Z" fill="#009688" />
  </svg>
);

const SafetyGateLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path
      d="M12 3L19 6v5.8c0 4.5-3 8.4-7 9.7-4-1.3-7-5.2-7-9.7V6l7-3Z"
      stroke="#171717"
      strokeWidth="1.8"
    />
    <path d="m9.2 12.2 2 2 3.8-4" stroke="#FF7A2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CodePatchLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path d="M8 8L4 12l4 4M16 8l4 4-4 4" stroke="#171717" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.5 6.5L10.5 17.5" stroke="#FF7A2F" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const GithubMcpLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <rect x="3.5" y="5" width="7" height="14" rx="2" stroke="#171717" strokeWidth="1.8" />
    <rect x="13.5" y="5" width="7" height="14" rx="2" stroke="#FF7A2F" strokeWidth="1.8" />
    <path d="M10.5 10h3M10.5 14h3" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const PullRequestLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="6.5" cy="6.5" r="2.2" stroke="#171717" strokeWidth="1.8" />
    <circle cx="6.5" cy="17.5" r="2.2" stroke="#171717" strokeWidth="1.8" />
    <circle cx="17.5" cy="17.5" r="2.2" stroke="#FF7A2F" strokeWidth="1.8" />
    <path d="M6.5 8.8v6.4M17.5 15.2V9.5a3 3 0 0 0-3-3H11" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const ApprovalLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="12" cy="12" r="8.8" stroke="#171717" strokeWidth="1.8" />
    <path d="m8.5 12.2 2.4 2.4 4.8-5" stroke="#FF7A2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LiveSseLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <path d="M3 12h3.5l2.2-5 3.6 10 2.4-5H21" stroke="#FF7A2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type AppName = Stage['apps'][number];

const APP_LOGOS: Record<AppName, (props: SVGProps<SVGSVGElement>) => ReactElement> = {
  GitHub: GithubLogo,
  Actions: GithubActionsLogo,
  Webhooks: WebhookLogo,
  PostgreSQL: PostgresLogo,
  pgvector: PgvectorLogo,
  FastEmbed: FastEmbedLogo,
  DeepSeek: DeepSeekLogo,
  LangGraph: LangGraphLogo,
  FastAPI: FastApiLogo,
  SafetyGate: SafetyGateLogo,
  CodePatch: CodePatchLogo,
  GitHubMCP: GithubMcpLogo,
  PullRequest: PullRequestLogo,
  Approval: ApprovalLogo,
  LiveSSE: LiveSseLogo,
};

const STAGE_ICONS = {
  events: Webhook,
  intelligence: Database,
  safety: ShieldCheck,
  control: GitPullRequest,
};

type AppLogosProps = { stage: Stage; tiles: boolean; className?: string };

const AppLogos = ({ stage, tiles, className }: AppLogosProps) => {
  return (
    <div
      className={cn(
        'n3-stage-apps flex shrink-0 items-center',
        tiles ? 'gap-[0.45em]' : 'gap-[0.3em]',
        className
      )}
    >
      {stage.apps.map((app) => {
        const Logo = APP_LOGOS[app];

        return tiles ? (
          <span
            key={app}
            title={app}
            className="border-(color:--color-n3-line) grid size-[2.15em] place-items-center rounded-[0.6em] border bg-white shadow-[0_1px_2px_rgb(60_50_40/0.06)]"
          >
            <Logo className="size-[1.2em]" />
          </span>
        ) : (
          <span key={app} title={app} className="inline-flex">
            <Logo className="size-[1.45em]" />
          </span>
        );
      })}
      <span className="sr-only">Powered by {stage.apps.join(', ')}</span>
    </div>
  );
};

const StageCardBody = ({ index }: { index: number }) => {
  const stage = STAGES[index];
  const main = isMain(stage);
  const Icon = 'icon' in stage ? STAGE_ICONS[stage.icon] : null;

  return (
    <div className="grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]">
      <span className="text-(color:--color-n3-grey) col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-medium tabular-nums">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div
        className={cn(
          'col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.5em]',
          main && 'col-span-2'
        )}
      >
        <p className="text-(color:--color-n3-ink) text-[1.02em] leading-[1.25] font-semibold tracking-[-0.015em]">
          {stage.title}
        </p>
        {main && (
          <span className="text-(color:--color-n3-accent) shrink-0 text-[0.7em] font-semibold tracking-[0.11em] uppercase">
            Main layer
          </span>
        )}
      </div>

      {Icon && (
        <span className="col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center">
          <Icon className="text-(color:--color-n3-accent) size-[1.25em]" strokeWidth={1.7} aria-hidden />
        </span>
      )}
      <div className={cn('col-start-2 row-start-2 mt-[0.4em]', main && 'col-span-2')}>
        <p className="text-(color:--color-n3-grey) text-[0.86em] leading-[1.45]">
          {stage.items.join(' · ')}
        </p>
        {main && <AppLogos stage={stage} tiles className="mt-[0.75em] justify-end" />}
      </div>

      {!main && (
        <AppLogos stage={stage} tiles={false} className="col-start-3 row-span-2 row-start-1 self-center" />
      )}
    </div>
  );
};

// ───── Stage Cards & Connectors ─────
const pct = (n: number) => `${(n / ARTBOARD) * 100}%`;
const cardDirection = (index: number) => (STAGES[index].side === 'left' ? -1 : 1);

type StageCardProps = {
  index: number;
  progress: MotionValue<number>;
  open: boolean;
  lit: boolean;
  onHover: (index: number | null) => void;
};

const StageCard = ({ index, progress, open, lit, onHover }: StageCardProps) => {
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
  const x = useTransform(
    progress,
    [0, 1],
    [-cardDirection(index) * STAGE_CARDS.restInset, cardDirection(index) * STAGE_CARDS.outward]
  );

  const stage = STAGES[index];
  const { edge, width } = STAGE_CARDS[stage.side];
  const left = stage.side === 'left' ? edge : 100 - edge - width;

  const handlePointerEnter = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') onHover(index);
  };

  const handlePointerLeave = () => {
    onHover(null);
  };

  return (
    <li
      style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }}
      className="absolute -translate-y-1/2"
    >
      <m.div
        style={{ opacity, x }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cn(
          'n3-stage-card',
          open && 'pointer-events-auto',
          lit && 'n3-stage-card-lit'
        )}
      >
        <StageCardBody index={index} />
      </m.div>
    </li>
  );
};

type StageCardsProps = {
  progress: MotionValue<number>;
  open: boolean;
  hovered: number | null;
  onHover: (index: number | null) => void;
};

const StageCards = ({ progress, open, hovered, onHover }: StageCardsProps) => {
  return (
    <ul
      aria-label="Autonomous CI/CD remediation architecture layers"
      aria-hidden={!open}
      className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.65cqw,14.5px)] md:block"
    >
      {STAGES.map((stage, i) => (
        <StageCard
          key={stage.title}
          index={i}
          progress={progress}
          open={open}
          lit={hovered === i}
          onHover={onHover}
        />
      ))}
    </ul>
  );
};

type SyntraStageConnectorProps = {
  className?: string;
  plate: number;
  card: number;
  y: number;
  side: 'left' | 'right';
  index: number;
  main: boolean;
  lit: boolean;
  active: boolean;
  progress: MotionValue<number>;
};

const lineEnds = (plate: number, card: number, side: 'left' | 'right') => {
  const dir = side === 'right' ? 1 : -1;
  return { plateX: plate + dir * 7, nodeX: card - dir * 10 };
};

const SyntraStageConnector = ({
  plate,
  card,
  y,
  side,
  index,
  main,
  lit,
  active,
  progress,
  className,
}: SyntraStageConnectorProps) => {
  const show = useTransform(progress, [0.55, 0.9], [0, 1]);
  const t = useMotionValue(0);

  const beadX = useTransform(t, (k) => {
    const ends = lineEnds(plate, card, side);
    return ends.nodeX + (ends.plateX - ends.nodeX) * k;
  });

  const beadOpacity = useTransform([t, show], ([k, s]) => Number(s) * Math.sin(Math.PI * Number(k)));

  const { plateX, nodeX } = lineEnds(plate, card, side);

  useEffect(() => {
    if (!active) return;

    const controls = animate(t, [0, 1], {
      duration: STAGE_CARDS.beadSeconds,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: 1.4,
      delay: 0.5 + index * 0.25,
    });

    return () => {
      controls.stop();
      t.set(0);
    };
  }, [active, index, t]);

  return (
    <m.svg
      aria-hidden
      viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`}
      style={{ opacity: show }}
      className={className}
    >
      <line x1={plateX} x2={nodeX} y1={y} y2={y} stroke="#CFCAC1" strokeWidth="1" />
      <m.line
        x1={plateX}
        x2={nodeX}
        y1={y}
        y2={y}
        stroke={ORANGE}
        strokeWidth="1.2"
        initial={false}
        animate={{ opacity: lit ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={plateX} cy={y} r="2.6" fill="#A8A399" />
      <m.circle
        cx={nodeX}
        cy={y}
        r={main ? 10 : 8}
        fill={ORANGE}
        initial={false}
        animate={{ opacity: lit || main ? 0.22 : 0.12 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={nodeX} cy={y} r="3.6" fill={ORANGE} />
      <m.circle cx={beadX} cy={y} r="2.6" fill={ORANGE} style={{ opacity: beadOpacity }} />
    </m.svg>
  );
};

type StageConnectorsProps = {
  progress: MotionValue<number>;
  active: boolean;
  hovered: number | null;
};

const StageConnectors = ({ progress, active, hovered }: StageConnectorsProps) => {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {STAGES.map((stage, i) => {
        const { edge, width } = STAGE_CARDS[stage.side];
        const cardEdge = stage.side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10;

        return (
          <SyntraStageConnector
            key={stage.title}
            plate={tipX(i, stage.side)}
            card={cardEdge}
            y={cornerY(i)}
            side={stage.side}
            index={i}
            main={isMain(stage)}
            lit={hovered === i}
            active={active}
            progress={progress}
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          />
        );
      })}
    </div>
  );
};

const StageList = ({ reduce }: { reduce: boolean }) => {
  return (
    <m.ul
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
      aria-label="Autonomous CI/CD remediation architecture layers"
      className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 text-[13px] sm:grid-cols-2 md:hidden"
    >
      {STAGES.map((stage, i) => (
        <li key={stage.title} className="n3-stage-card">
          <StageCardBody index={i} />
        </li>
      ))}
    </m.ul>
  );
};

// ───── Interactive 3D Isometric Core Visual ─────
const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
};

const isPageVisible = () => !document.hidden;
const isPageVisibleOnServer = () => true;

type ParallaxLayerProps = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  reach: number;
  children: ReactNode;
};

const ParallaxLayer = ({ x, y, reach, children }: ParallaxLayerProps) => {
  const tx = useTransform(x, (v) => v * reach);
  const ty = useTransform(y, (v) => v * reach);

  return (
    <m.div style={{ x: tx, y: ty }} className="pointer-events-none absolute inset-0">
      {children}
    </m.div>
  );
};

type TiltedProps = {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  children: ReactNode;
};

const Tilted = ({ rotateX, rotateY, children }: TiltedProps) => {
  return (
    <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
      <m.div style={{ rotateX, rotateY }} className="absolute inset-0">
        <div className="n3-float absolute inset-0">{children}</div>
      </m.div>
    </div>
  );
};

const CoreVisual = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  const pointerType = useRef('mouse');
  const visualRef = useRef<HTMLDivElement>(null);

  const reduce = useReducedMotion() ?? false;
  const onScreen = useInView(visualRef, { initial: true, margin: '40px' });
  const pageVisible = useSyncExternalStore(
    subscribeToVisibility,
    isPageVisible,
    isPageVisibleOnServer
  );

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
  const rotateY = useTransform(x, (v) => v * MOTION.tiltDegrees);

  const target = useMotionValue(0);
  const progress = useSpring(target, reduce ? { duration: 0.01 } : EXPLODE.spring);

  const rotateX = useTransform(
    [y, progress],
    ([v, p]) => Number(v) * -MOTION.tiltDegrees + Number(p) * 4
  );
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
  const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55]);
  const orbitOpacity = useTransform(progress, [0, 0.6], [1, MOTION.orbitOpenOpacity]);
  const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);

  const beadsPaused = open || !onScreen || !pageVisible;

  useEffect(() => {
    target.set(open ? 1 : 0);
  }, [open, target]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;

    const box = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
    py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
    setOpen(false);
  };

  const handleCardHover = (index: number | null) => {
    setHovered(index);
    if (index !== null && !reduce) setOpen(true);
  };

  const handleCorePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    pointerType.current = e.pointerType;
  };

  const handleCorePointerEnter = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && !reduce) setOpen(true);
  };

  const handleCoreClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 || pointerType.current !== 'mouse') setOpen((v) => !v);
  };

  const handleCoreBlur = () => {
    setOpen(false);
  };

  return (
    <LazyMotion features={domAnimation}>
      <>
        <div
          ref={visualRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="n3-enter @container relative -my-[6%] -ml-[12.5%] aspect-square w-[125%] max-w-none md:mx-auto md:my-0 md:w-full md:max-w-[840px] lg:mx-0 lg:w-[104%] lg:max-w-none"
        >
          <div className="absolute inset-0">
            <div aria-hidden className="n3-halo pointer-events-none absolute inset-[6%]" />

            <div className="n3-fade-edge absolute inset-0">
              <ParallaxLayer x={x} y={y} reach={-MOTION.backdropParallax}>
                <SyntraDepthBackdrop className="absolute inset-0 size-full overflow-visible" />
                <SyntraTechnicalBackdrop className="absolute inset-0 size-full overflow-visible" />
              </ParallaxLayer>
            </div>

            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div style={{ opacity: orbitOpacity }} className="absolute inset-0">
                <SyntraOrbitalSystem className="absolute inset-0 size-full overflow-visible" />
                <SyntraParticles
                  half="back"
                  animate={!reduce}
                  paused={beadsPaused}
                  className="absolute inset-0 size-full overflow-visible"
                />
              </m.div>
            </ParallaxLayer>

            <m.div style={{ opacity: shadowOpacity }} className="absolute inset-0">
              <SyntraCoreShadow className="pointer-events-none absolute inset-0 size-full overflow-visible" />
            </m.div>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <m.div style={{ opacity: restOpacity }} className="absolute inset-0">
                <SyntraCoreObject className="absolute inset-0 size-full overflow-visible" />
              </m.div>
              <m.div style={{ opacity: explodedOpacity }} className="absolute inset-0">
                <SyntraExplodedCore
                  progress={progress}
                  className="absolute inset-0 size-full overflow-visible"
                />
              </m.div>
              <StageConnectors progress={progress} active={open && !reduce} hovered={hovered} />
            </Tilted>

            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div style={{ opacity: orbitOpacity }} className="absolute inset-0">
                <SyntraParticles
                  half="front"
                  animate={!reduce}
                  paused={beadsPaused}
                  className="absolute inset-0 size-full overflow-visible"
                />
              </m.div>
            </ParallaxLayer>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <StageCards
                progress={progress}
                open={open}
                hovered={hovered}
                onHover={handleCardHover}
              />
            </Tilted>
          </div>

          <m.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="text-(color:--color-n3-grey) pointer-events-none absolute top-[84%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-1.5 text-[12.5px] whitespace-nowrap"
          >
            <MousePointer2 className="text-(color:--color-n3-accent) size-3.5" strokeWidth={1.8} />
            <span className="[@media(hover:none)]:hidden">Hover to inspect architecture layers</span>
            <span className="hidden [@media(hover:none)]:inline">Tap to inspect architecture layers</span>
          </m.p>

          <button
            type="button"
            aria-expanded={open}
            aria-label="Inspect 5-layer autonomous remediation architecture"
            onPointerDown={handleCorePointerDown}
            onPointerEnter={handleCorePointerEnter}
            onClick={handleCoreClick}
            onBlur={handleCoreBlur}
            className="focus-visible:outline-(color:--color-n3-accent) absolute top-[30%] left-[22%] h-[44%] w-[56%] cursor-pointer rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4"
          />
        </div>
        <StageList reduce={reduce} />
      </>
    </LazyMotion>
  );
};

// ───── 3D Cube Label Flip ─────
const FlipLabel = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <span className="n3-flip-box">
      <span className={cn('n3-flip-face', className)}>{children}</span>
      <span aria-hidden className={cn('n3-flip-face n3-flip-back', className)}>
        {children}
      </span>
    </span>
  );
};

// ───── Hero Copy & Factual Architectural Descriptors ─────
const METRIC_ICONS = {
  workflows: Workflow,
  layers: Layers,
  vectors: Cpu,
};

const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

type HeroActionProps = {
  onOpenDashboard: () => void;
  onGetStarted: () => void;
  onNavigateRoute: (path: string) => void;
  isLoading?: boolean;
};

const HeroCopy = ({ onOpenDashboard, isLoading }: Pick<HeroActionProps, 'onOpenDashboard' | 'isLoading'>) => {
  return (
    <div className="flex flex-col justify-center">
      <p
        {...rise(0.1)}
        className="n3-rise text-(color:--color-n3-grey) flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] uppercase"
      >
        <span aria-hidden className="n3-dot bg-(color:--color-n3-accent) size-2 rounded-full" />
        {COPY.eyebrow}
      </p>

      <h1 id="n3-title" {...rise(0.18)} className="n3-rise n3-h1 text-(color:--color-n3-ink) n3-mt-7 font-normal">
        <span className="block">{COPY.headline}</span>
        <span className="text-(color:--color-n3-accent) block font-medium">{COPY.accentLine}</span>
      </h1>

      <p
        {...rise(0.3)}
        className="n3-rise text-(color:--color-n3-grey) n3-mt-7 max-w-[32rem] text-[17px] leading-[1.6] lg:text-[19px]"
      >
        {COPY.body}
      </p>

      <div {...rise(0.4)} className="n3-rise n3-mt-9 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenDashboard}
          disabled={isLoading}
          className="n3-flip n3-btn-primary bg-(color:--color-n3-accent) focus-visible:outline-(color:--color-n3-ink) inline-flex h-13 cursor-pointer items-center rounded-full text-[16px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 sm:h-14"
        >
          <FlipLabel className="gap-2.5">
            {COPY.primaryCta}
            <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
          </FlipLabel>
        </button>
        <a
          href="#architecture"
          className="n3-flip n3-btn-secondary border-(color:--color-n3-line) text-(color:--color-n3-ink) focus-visible:outline-(color:--color-n3-accent) inline-flex h-13 items-center rounded-full border bg-white/60 text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-14"
        >
          <FlipLabel className="gap-3">
            <span className="border-(color:--color-n3-ink) grid size-5 place-items-center rounded-full border">
              <Play className="size-2.5 fill-current" strokeWidth={0} aria-hidden />
            </span>
            {COPY.secondaryCta}
          </FlipLabel>
        </a>
      </div>

      <dl
        {...rise(0.58)}
        className="n3-rise n3-mt-12 n3-lg-mt-16 grid grid-cols-3 sm:flex sm:items-stretch"
      >
        {METRICS.map(({ value, label, icon }, i) => {
          const Icon = METRIC_ICONS[icon];

          return (
            <div
              key={label}
              className={cn(
                'n3-metric-item flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3',
                i > 0 && 'n3-metric-divider border-(color:--color-n3-line) border-l'
              )}
            >
              <Icon className="text-(color:--color-n3-ink) size-7 shrink-0 sm:size-8" strokeWidth={1.3} aria-hidden />
              <div>
                <dd className="text-(color:--color-n3-ink) text-[15px] leading-5 font-semibold">{value}</dd>
                <dt className="text-(color:--color-n3-grey) text-[12.5px] leading-4 sm:text-[13px] sm:leading-5">
                  {label}
                </dt>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
};

// ───── Isometric Floor Grid & Cursor Spotlight ─────
const CELL = { w: 84, h: 48 };

type SyntraFloorGridProps = SVGProps<SVGSVGElement> & {
  id: string;
  stroke?: string;
  strokeWidth?: number;
};

const SyntraFloorGrid = ({
  id,
  stroke = '#D3CFC6',
  strokeWidth = 0.8,
  ...props
}: SyntraFloorGridProps) => {
  return (
    <svg aria-hidden width="100%" height="100%" {...props}>
      <defs>
        <pattern id={id} width={CELL.w} height={CELL.h} patternUnits="userSpaceOnUse">
          <path
            d={`M0 ${CELL.h / 2}L${CELL.w / 2} 0L${CELL.w} ${CELL.h / 2}M0 ${CELL.h / 2}L${CELL.w / 2} ${CELL.h}L${CELL.w} ${CELL.h / 2}`}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

const SPOT = 340;

const HeroFloor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const litRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const spot = spotRef.current;
    const lit = litRef.current;
    const section = el?.parentElement;

    if (!el || !spot || !lit || !section) return;

    const resize = new ResizeObserver(([entry]) => {
      lit.style.width = `${entry.contentRect.width}px`;
      lit.style.height = `${entry.contentRect.height}px`;
    });

    resize.observe(section);

    let frame = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect();
        const x = e.clientX - box.left - SPOT / 2;
        const y = e.clientY - box.top - SPOT / 2;

        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
        el.dataset.spot = 'on';
      });
    };

    const handlePointerLeave = () => {
      cancelAnimationFrame(frame);
      el.dataset.spot = 'off';
    };

    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-spot="off"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <SyntraFloorGrid id="n3-floor-cell" className="n3-floor absolute inset-0" />
      <div ref={spotRef} style={{ width: SPOT, height: SPOT }} className="n3-floor-spot">
        <div ref={litRef} className="n3-floor-lit">
          <SyntraFloorGrid
            id="n3-floor-cell-lit"
            stroke="#FF7A2F"
            strokeWidth={1}
            className="block size-full"
          />
        </div>
      </div>
    </div>
  );
};

// ───── Hero Section ─────
const Hero = ({
  onOpenDashboard,
  isLoading,
}: Pick<HeroActionProps, 'onOpenDashboard' | 'isLoading'>) => {
  return (
    <section id="top" aria-labelledby="n3-title" className="n3-hero relative isolate overflow-x-clip">
      <HeroFloor />
      <div className="n3-frame n3-hero-grid mx-auto grid max-w-360 items-center gap-6 lg:min-h-[inherit] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-20">
        <HeroCopy onOpenDashboard={onOpenDashboard} isLoading={isLoading} />
        <CoreVisual />
      </div>
    </section>
  );
};

// ───── AutoRemed Brand Mark (Navbar) ─────
export const AutoRemedMark = (props: SVGProps<SVGSVGElement>) => {
  const uid = useId().replace(/[^\w-]/g, '');
  return (
    <svg viewBox="-27 -27 54 54" aria-hidden {...props}>
      <defs>
        <linearGradient id={`${uid}-mark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9A5C" />
          <stop offset="1" stopColor="#FF7A2F" />
        </linearGradient>
      </defs>
      <PipelineGlyph fill={`url(#${uid}-mark)`} fades />
    </svg>
  );
};

// ───── Navbar ─────
const Navbar = ({
  onOpenDashboard,
  onGetStarted,
  isLoading,
}: Pick<HeroActionProps, 'onOpenDashboard' | 'onGetStarted' | 'isLoading'>) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    const root = el?.closest<HTMLElement>('.n3-root');

    if (!el || !root) return;

    const measure = () =>
      root.style.setProperty('--n3-nav-space', `${el.getBoundingClientRect().height}px`);
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(el);
    document.fonts?.ready.then(measure);

    return () => observer.disconnect();
  }, []);

  const handleMenuToggle = () => setOpen((v) => !v);
  const handleMenuClose = () => setOpen(false);

  return (
    <LazyMotion features={domAnimation}>
      <header ref={wrapRef} className="n3-drop sticky top-0 z-50">
        <div className={cn('n3-nav-bar', (scrolled || open) && 'n3-nav-bar-scrolled')}>
          <nav
            aria-label="Primary"
            className="n3-frame mx-auto flex h-18 max-w-360 items-center justify-between lg:h-22"
          >
            <a
              href="#top"
              aria-label="Autonomous CI/CD Agent home"
              className="text-(color:--color-n3-ink) flex items-center gap-2.5"
            >
              <AutoRemedMark className="size-8 sm:size-9" />
              <div className="flex flex-col">
                <span className="text-[22px] leading-none font-semibold tracking-[-0.035em] sm:text-[24px]">
                  AutoRemed
                </span>
                <span className="text-(color:--color-n3-grey) hidden text-[10px] font-medium tracking-[0.12em] uppercase sm:block">
                  Autonomous CI/CD Agent
                </span>
              </div>
            </a>

            <ul className="hidden items-center gap-9 lg:flex">
              {NAV_LINKS.map(({ label, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="n3-nav-link text-(color:--color-n3-ink) hover:text-(color:--color-n3-accent) focus-visible:text-(color:--color-n3-accent) inline-flex items-center gap-1 text-[15.5px] font-medium transition-colors duration-200 focus-visible:outline-none"
                  >
                    {label}
                    {external && <ArrowUpRight className="size-3.5 opacity-65" aria-hidden />}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 sm:gap-3.5">
              <button
                type="button"
                onClick={onOpenDashboard}
                disabled={isLoading}
                className="n3-nav-link text-(color:--color-n3-ink) hover:text-(color:--color-n3-accent) hidden cursor-pointer text-[15.5px] font-medium transition-colors duration-200 sm:block"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={onGetStarted}
                disabled={isLoading}
                className="n3-flip n3-nav-cta bg-(color:--color-n3-ink) focus-visible:outline-(color:--color-n3-accent) inline-flex h-11 cursor-pointer items-center rounded-full text-[14.5px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-12 sm:text-[15.5px]"
              >
                <FlipLabel className="gap-2">
                  Get Started
                  <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
                </FlipLabel>
              </button>
              <button
                type="button"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="n3-mobile-menu"
                onClick={handleMenuToggle}
                className="text-(color:--color-n3-ink) grid size-11 cursor-pointer place-items-center rounded-full lg:hidden"
              >
                {open ? <X className="size-5" strokeWidth={1.6} /> : <Menu className="size-5" strokeWidth={1.6} />}
              </button>
            </div>
          </nav>

          <AnimatePresence initial={false}>
            {open && (
              <m.div
                id="n3-mobile-menu"
                initial={reduce ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="n3-frame pb-5 lg:hidden"
              >
                <ul className="border-(color:--color-n3-ink)/10 flex flex-col border-t pt-2">
                  {NAV_LINKS.map(({ label, href, external }) => (
                    <li key={label}>
                      <a
                        href={href}
                        onClick={handleMenuClose}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="text-(color:--color-n3-ink) flex h-11 items-center justify-between text-[16px] font-medium"
                      >
                        <span>{label}</span>
                        {external && <ArrowUpRight className="size-4 opacity-60" />}
                      </a>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        handleMenuClose();
                        onOpenDashboard();
                      }}
                      className="text-(color:--color-n3-accent) flex h-11 w-full cursor-pointer items-center text-left text-[16px] font-semibold"
                    >
                      Dashboard
                    </button>
                  </li>
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </LazyMotion>
  );
};

// ───── Architecture & Capabilities Sections (Anchored by Navbar & Secondary CTA) ─────
const ARCHITECTURE_DETAILS = [
  {
    layer: '01',
    title: 'GitHub CI/CD Events',
    subtitle: 'Webhooks · Failures · Triggers',
    detail:
      'Receives HMAC-SHA256 verified GitHub workflow_run, pull_request, push, and deployment failure webhooks, extracting failed job logs while ignoring self-authored agent branches.',
  },
  {
    layer: '02',
    title: 'Repository Intelligence',
    subtitle: 'RSI · pgvector · Context',
    detail:
      'Queries the deterministic PostgreSQL Repository Structure Index for file roles, symbols, and 1-hop import graphs alongside 1024-dimensional FastEmbed + pgvector episodic fix memory.',
  },
  {
    layer: '03',
    title: 'AI Remediation Engine',
    subtitle: 'DeepSeek · LangGraph · Diagnosis',
    detail:
      'Orchestrates an 11-node CI remediation graph, a 5-node scored PR review graph, and a 4-node CD diagnosis graph powered by DeepSeek coding and reasoning models with bounded 3-hop context expansion.',
    main: true,
  },
  {
    layer: '04',
    title: 'Safety-Gated Repair',
    subtitle: 'Validation · Review · GitHub MCP',
    detail:
      'Enforces pre-fetch and post-fix sensitivity checks blocking secrets and infrastructure files, then applies changes through a 3-tier exact, whitespace-normalized, and difflib fuzzy patcher.',
  },
  {
    layer: '05',
    title: 'Fix PR & Human Control',
    subtitle: 'Pull Requests · Approvals · Monitoring',
    detail:
      'Pushes remediation branches and opens pull requests via GitHub MCP, streams live state transitions over Server-Sent Events, and supports optional Telegram human-in-the-loop approval actions.',
  },
] as const;

const CAPABILITY_CARDS = [
  {
    title: 'Autonomous CI Failure Remediation',
    tag: 'LangGraph · 11 Nodes',
    description:
      'Automatically fetches failed GitHub Actions job logs, resolves changed symbols and direct importers from RSI, recalls prior merged fixes, and synthesizes targeted search-and-replace patches.',
    icon: GitBranch,
  },
  {
    title: 'Deterministic Repository Structure Index',
    tag: 'PostgreSQL · Zero Indexing Tokens',
    description:
      'Parses Python and JavaScript/TypeScript repositories into relational tables for file roles, symbols, import edges, and sensitivity flags—updated incrementally on default-branch pushes.',
    icon: Network,
  },
  {
    title: '1024D Local Vector Episodic Memory',
    tag: 'FastEmbed · pgvector HNSW',
    description:
      'Distills human-merged fix pull requests into error signatures, root causes, and fix summaries embedded locally with BAAI/bge-large-en-v1.5 for cosine similarity recall on future failures.',
    icon: Database,
  },
  {
    title: 'Scored PR Review & Quality Gates',
    tag: 'Diff × Symbol Overlap',
    description:
      'Computes modified symbol overlap and 1-hop blast radius on opened pull requests, posts itemized 0–100 review comments, updates GitHub commit status, and gates low-scoring changes.',
    icon: FileCode2,
  },
  {
    title: 'Cloud-Agnostic CD Failure Diagnostics',
    tag: 'AWS · GCP · Azure · Custom',
    description:
      'Normalizes deployment failures into a shared CDFailureContext, enriches with CloudWatch, GCP Cloud Logging, or Azure Monitor logs, and generates structured root-cause reports.',
    icon: Activity,
  },
  {
    title: 'Dual Sensitivity Gates & HITL Control',
    tag: 'Pre-Fetch & Post-Fix Guardrails',
    description:
      'Blocks autonomous edits to auth, credentials, Terraform, Docker, Kubernetes, and CI workflow files while giving engineers real-time SSE visibility and optional Telegram approval controls.',
    icon: ShieldCheck,
  },
] as const;

const ArchitectureAndCapabilities = ({
  onOpenDashboard,
  onNavigateRoute,
}: Pick<HeroActionProps, 'onOpenDashboard' | 'onNavigateRoute'>) => {
  return (
    <>
      <section id="architecture" aria-labelledby="n3-arch-heading" className="n3-section">
        <div className="n3-frame mx-auto max-w-360">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-(color:--color-n3-accent) text-[12px] font-semibold tracking-[0.2em] uppercase">
                FIVE-LAYER REMEDIATION STACK
              </p>
              <h2
                id="n3-arch-heading"
                className="text-(color:--color-n3-ink) n3-mt-7 text-[clamp(1.85rem,1.2rem+2vw,2.75rem)] leading-[1.12] font-normal tracking-[-0.03em]"
              >
                From broken build to verified pull request.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateRoute('/about/architecture')}
                className="border-(color:--color-n3-line) text-(color:--color-n3-ink) hover:border-(color:--color-n3-accent) inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border bg-white/80 px-5 text-[14px] font-medium transition-colors"
              >
                View Technical Blueprints
                <ArrowUpRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>

          <div className="n3-mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {ARCHITECTURE_DETAILS.map((item) => (
              <article
                key={item.layer}
                className={cn('n3-arch-card flex flex-col justify-between', 'main' in item && item.main && 'n3-arch-card-main')}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-(color:--color-n3-grey) text-[12px] font-semibold tracking-[0.14em] tabular-nums">
                      LAYER {item.layer}
                    </span>
                    {'main' in item && item.main && (
                      <span className="text-(color:--color-n3-accent) text-[11px] font-semibold tracking-[0.12em] uppercase">
                        Main Layer
                      </span>
                    )}
                  </div>
                  <h3 className="text-(color:--color-n3-ink) mt-3 text-[18px] leading-snug font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="text-(color:--color-n3-accent) mt-1 text-[12.5px] font-medium">
                    {item.subtitle}
                  </p>
                  <p className="text-(color:--color-n3-grey) mt-3.5 text-[14px] leading-[1.55]">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="capabilities" aria-labelledby="n3-cap-heading" className="n3-section">
        <div className="n3-frame mx-auto max-w-360">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-(color:--color-n3-accent) text-[12px] font-semibold tracking-[0.2em] uppercase">
                PLATFORM CAPABILITIES
              </p>
              <h2
                id="n3-cap-heading"
                className="text-(color:--color-n3-ink) n3-mt-7 text-[clamp(1.85rem,1.2rem+2vw,2.75rem)] leading-[1.12] font-normal tracking-[-0.03em]"
              >
                Engineered for repository-aware precision.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateRoute('/about')}
                className="border-(color:--color-n3-line) text-(color:--color-n3-ink) hover:border-(color:--color-n3-accent) inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border bg-white/80 px-5 text-[14px] font-medium transition-colors"
              >
                Mission & Overview
                <ArrowUpRight className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={onOpenDashboard}
                className="bg-(color:--color-n3-ink) hover:bg-(color:--color-n3-accent) inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-[14px] font-medium text-white transition-colors"
              >
                Open Live Monitor
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>

          <div className="n3-mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_CARDS.map(({ title, tag, description, icon: Icon }) => (
              <article key={title} className="n3-arch-card">
                <div className="flex items-center justify-between">
                  <span className="border-(color:--color-n3-line) grid size-10 place-items-center rounded-xl border bg-white">
                    <Icon className="text-(color:--color-n3-accent) size-5" strokeWidth={1.7} aria-hidden />
                  </span>
                  <span className="text-(color:--color-n3-grey) text-[12px] font-medium">{tag}</span>
                </div>
                <h3 className="text-(color:--color-n3-ink) mt-4 text-[18px] leading-snug font-semibold tracking-[-0.015em]">
                  {title}
                </h3>
                <p className="text-(color:--color-n3-grey) mt-2.5 text-[14.5px] leading-[1.6]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

// ───── Root Component ─────
const motionVars = {
  '--n3-float': MOTION.floatDistance,
  '--n3-float-seconds': `${MOTION.floatSeconds}s`,
} as CSSProperties;

export type SyntraHeroProps = {
  onOpenDashboard: () => void;
  onGetStarted: () => void;
  onNavigateRoute: (path: string) => void;
  isLoading?: boolean;
};

export const SyntraHero = ({
  onOpenDashboard,
  onGetStarted,
  onNavigateRoute,
  isLoading = false,
}: SyntraHeroProps) => (
  <>
    <style>{BLOCK_CSS}</style>
    <div style={motionVars} className="n3-root n3-bg w-full antialiased">
      <Navbar
        onOpenDashboard={onOpenDashboard}
        onGetStarted={onGetStarted}
        isLoading={isLoading}
      />
      <Hero onOpenDashboard={onOpenDashboard} isLoading={isLoading} />
      <ArchitectureAndCapabilities
        onOpenDashboard={onOpenDashboard}
        onNavigateRoute={onNavigateRoute}
      />
    </div>
  </>
);

export default SyntraHero;
