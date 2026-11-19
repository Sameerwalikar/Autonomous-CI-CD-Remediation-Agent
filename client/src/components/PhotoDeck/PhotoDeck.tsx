import * as React from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useReducedMotion,
  animate,
  type PanInfo,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';

function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(' ');
}

const PHOTO_DECK_CSS = `
.pdeck-shell {
  padding: 1.5rem;
  background-color: #f3f1ec;
  border: 1px solid rgba(23, 23, 23, 0.08);
  border-radius: 1.25rem;
  box-shadow:
    0 1px 2px rgba(60, 50, 40, 0.04),
    0 20px 44px -22px rgba(90, 78, 62, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

@media (min-width: 768px) {
  .pdeck-shell {
    padding: 2.25rem 2.75rem;
  }
}

@media (min-width: 1280px) {
  .pdeck-shell {
    padding: 2.75rem 3.25rem;
  }
}

.pdeck-copy {
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
}

.pdeck-mt-3 { margin-top: 0.75rem; }
.pdeck-mt-4 { margin-top: 1rem; }
.pdeck-mt-6 { margin-top: 1.5rem; }
.pdeck-pb-1 { padding-bottom: 0.25rem; }

.pdeck-pill {
  padding: 0.45rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid rgba(23, 23, 23, 0.1);
  background: rgba(255, 255, 255, 0.65);
  color: #6e6a64;
  font-size: 12.5px;
  font-weight: 500;
  transition: all 200ms ease;
}

.pdeck-pill:hover {
  border-color: rgba(255, 122, 47, 0.45);
  color: #171717;
  background: rgba(255, 255, 255, 0.95);
}

.pdeck-pill-active {
  border-color: #ff7a2f;
  background: rgba(255, 122, 47, 0.11);
  color: #171717;
  font-weight: 600;
}

.pdeck-stage {
  margin-top: 1.25rem;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 1024px) {
  .pdeck-stage {
    margin-top: 1.5rem;
  }
}

.pdeck-card-frame {
  border: 6px solid #ffffff;
  border-radius: 16px;
  background: #ffffff;
  box-shadow:
    0 2px 4px rgba(23, 23, 23, 0.04),
    0 18px 38px -16px rgba(65, 55, 42, 0.28),
    0 0 0 1px rgba(23, 23, 23, 0.07);
}

.pdeck-card-bar {
  padding: 0.55rem 0.9rem;
  border-bottom: 1px solid #ece9e2;
  background: #faf9f6;
}

.pdeck-card-canvas {
  padding: 0.75rem;
  background: #ffffff;
}

@media (min-width: 640px) {
  .pdeck-card-canvas {
    padding: 1rem 1.25rem;
  }
}

.pdeck-expand-btn {
  padding: 0.3rem 0.65rem;
  border-radius: 9999px;
  border: 1px solid #dedad2;
  background: #ffffff;
  color: #171717;
  font-size: 11.5px;
  font-weight: 500;
  transition: border-color 200ms ease, color 200ms ease;
}

.pdeck-expand-btn:hover {
  border-color: #ff7a2f;
  color: #ff7a2f;
}

.pdeck-modal-bar {
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid rgba(23, 23, 23, 0.08);
  background: rgba(248, 247, 243, 0.94);
  backdrop-filter: blur(12px);
}

.pdeck-modal-body {
  padding: 1.25rem;
}

@media (min-width: 768px) {
  .pdeck-modal-body {
    padding: 2rem;
  }
}
`;

/* ---------- odometer ---------- */

function Reel({ digit, lh, reduce }: { digit: number; lh: number; reduce: boolean }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: -digit * lh }}
        transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span
            key={d}
            className="block text-center"
            style={{ height: lh, lineHeight: `${lh}px` }}
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({
  value,
  size = 16,
  pad = 2,
  reduce = false,
}: {
  value: number;
  size?: number;
  pad?: number;
  reduce?: boolean;
}) {
  const lh = Math.round(size * 1.2);
  const chars = String(value).padStart(pad, '0').split('');
  return (
    <span
      className="inline-flex font-semibold tabular-nums"
      style={{ fontSize: size, height: lh }}
      role="img"
      aria-label={String(value)}
    >
      <span aria-hidden className="inline-flex select-none">
        {chars.map((c, i) => (
          <Reel key={chars.length - i} digit={Number(c)} lh={lh} reduce={reduce} />
        ))}
      </span>
    </span>
  );
}

/* ---------- deck ---------- */

export interface DeckPhoto {
  src: string;
  title: string;
  place: string;
  note?: string;
}

export interface PhotoDeckProps {
  photos: DeckPhoto[];
  heading?: string;
  className?: string;
}

const tilt = [-1.8, 2.2, -2.8, 1.6];

export function PhotoDeck({
  photos,
  heading = 'Interactive Architecture Blueprints',
  className,
}: PhotoDeckProps) {
  const [order, setOrder] = React.useState(() => photos.map((_, i) => i));
  const [index, setIndex] = React.useState(0);
  const [leaving, setLeaving] = React.useState<{ id: number; dir: 1 | -1 } | null>(null);
  const [expanded, setExpanded] = React.useState(false);
  const [zoom, setZoom] = React.useState(1);

  const reduce = useReducedMotion() ?? false;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-320, 0, 320], [-10, 0, 10]);
  const busy = React.useRef(false);
  const entering = React.useRef(false);
  const dragged = React.useRef(false);

  const next = React.useCallback(
    (dir: 1 | -1 = 1) => {
      if (busy.current) return;
      busy.current = true;
      const top = order[0];
      setLeaving({ id: top, dir });
      animate(x, dir * 560, {
        duration: reduce ? 0.01 : 0.48,
        ease: [0.42, 0, 1, 1],
      }).then(() => {
        setOrder((o) => [...o.slice(1), o[0]]);
        setIndex((i) => (i + 1) % photos.length);
        x.set(0);
        setLeaving(null);
        busy.current = false;
      });
    },
    [order, photos.length, reduce, x]
  );

  const prev = React.useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    entering.current = true;
    setLeaving({ id: order[order.length - 1], dir: -1 });
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
    setIndex((i) => (i - 1 + photos.length) % photos.length);
  }, [order, photos.length]);

  const jumpTo = React.useCallback(
    (targetIdx: number) => {
      if (busy.current || targetIdx === order[0]) return;
      const pos = order.indexOf(targetIdx);
      if (pos === -1) return;
      if (pos === 1) {
        next(1);
        return;
      }
      if (pos === order.length - 1) {
        prev();
        return;
      }
      setOrder((o) => [...o.slice(pos), ...o.slice(0, pos)]);
      setIndex(targetIdx);
    },
    [next, order, prev]
  );

  // Previous card flies back in from the left, the reverse of next
  React.useLayoutEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    x.set(reduce ? 0 : -560);
    animate(x, 0, {
      duration: reduce ? 0.01 : 0.62,
      ease: [0.16, 1, 0.3, 1],
    }).then(() => {
      setLeaving(null);
      busy.current = false;
    });
  }, [order, reduce, x]);

  const onDragStart = () => {
    dragged.current = true;
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { x: dx } = info.offset;
    const v = info.velocity.x;
    const flick = Math.abs(v) > 600 && Math.abs(dx) > 40 && Math.sign(v) === Math.sign(dx);
    if (Math.abs(dx) > 110 || flick) {
      if (dx < 0) next(-1);
      else next(1);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 420, damping: 32 });
    }
    window.setTimeout(() => {
      dragged.current = false;
    }, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next(1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  // Close fullscreen modal on Escape and allow Left/Right arrows inside modal
  React.useEffect(() => {
    if (!expanded) return;
    const handleWindowKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
      if (e.key === 'ArrowRight') next(1);
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleWindowKey);
    return () => window.removeEventListener('keydown', handleWindowKey);
  }, [expanded, next, prev]);

  const openInspector = () => {
    setZoom(1);
    setExpanded(true);
  };

  const currentId = order[0];
  const current = photos[currentId];
  const visible = order.slice(0, 3);

  return (
    <>
      <style>{PHOTO_DECK_CSS}</style>

      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={heading}
        onKeyDown={onKeyDown}
        className={cn(
          'pdeck-shell grid w-full grid-cols-1 items-center gap-8 outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A2F]/40 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12',
          className
        )}
      >
        {/* Left copy & controls column */}
        <div className="pdeck-copy flex h-full flex-col justify-between gap-8">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.16em] text-[#6E6A64] uppercase">
              <span className="inline-block size-2 rounded-full bg-[#FF7A2F]" aria-hidden />
              {heading}
            </p>
          </div>

          <div className="min-h-[220px] sm:min-h-[240px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentId}
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
                  exit: {},
                }}
              >
                <div className="pdeck-pb-1 overflow-hidden">
                  <motion.h2
                    className="text-[clamp(28px,2.8vw,42px)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#171717]"
                    variants={{
                      hidden: { y: reduce ? '0%' : '100%' },
                      show: {
                        y: '0%',
                        transition: { duration: reduce ? 0 : 0.65, ease: [0.42, 0, 0, 1] },
                      },
                      exit: {
                        y: reduce ? '0%' : '-100%',
                        transition: { duration: reduce ? 0 : 0.28, ease: [0.42, 0, 1, 1] },
                      },
                    }}
                  >
                    {current.title}
                  </motion.h2>
                </div>

                <motion.p
                  className="pdeck-mt-3 text-[16px] font-medium text-[#FF7A2F] sm:text-[17px]"
                  variants={{
                    hidden: { opacity: 0, y: reduce ? 0 : 10 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: reduce ? 0 : 0.55, ease: [0.42, 0, 0, 1] },
                    },
                    exit: { opacity: 0, transition: { duration: reduce ? 0 : 0.18 } },
                  }}
                >
                  {current.place}
                </motion.p>

                {current.note && (
                  <motion.p
                    className="pdeck-mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-[#5C5852]"
                    variants={{
                      hidden: { opacity: 0, y: reduce ? 0 : 12 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: reduce ? 0 : 0.55, ease: [0.42, 0, 0, 1] },
                      },
                      exit: { opacity: 0, transition: { duration: reduce ? 0 : 0.18 } },
                    }}
                  >
                    {current.note}
                  </motion.p>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Quick-access diagram pills */}
            <div className="pdeck-mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Architecture diagrams">
              {photos.map((item, idx) => {
                const isActive = idx === currentId;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpTo(idx)}
                    className={cn('pdeck-pill cursor-pointer', isActive && 'pdeck-pill-active')}
                  >
                    <span className="mr-1.5 tabular-nums opacity-65">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Odometer & Prev / Next Controls */}
          <div className="flex items-center justify-between gap-6 border-t border-black/[0.07] pt-4">
            <div className="flex items-center gap-1.5 text-[16px] text-[#171717]">
              <Odometer value={index + 1} reduce={reduce} />
              <span className="text-[#171717]/35">/</span>
              <span className="font-medium tabular-nums text-[#171717]/40">
                {String(photos.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous architecture diagram"
                className="grid size-11 cursor-pointer place-items-center rounded-[11px] border border-black/10 bg-white text-[#171717] transition-colors hover:border-[#FF7A2F] hover:text-[#FF7A2F]"
              >
                <ArrowLeft className="size-[18px]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => next(1)}
                aria-label="Next architecture diagram"
                className="grid size-11 cursor-pointer place-items-center rounded-[11px] bg-[#FF7A2F] text-white shadow-sm transition-colors hover:bg-[#E5671F]"
              >
                <ArrowRight className="size-[18px]" strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </div>

        {/* Right landscape diagram stack */}
        <div className="pdeck-stage relative aspect-[16/11] w-full max-w-[780px] select-none sm:aspect-[16/10]">
          {visible
            .slice()
            .reverse()
            .map((id) => {
              const depth = visible.indexOf(id);
              const isTop = depth === 0;
              const p = photos[id];
              return (
                <motion.div
                  key={id}
                  className={cn('absolute inset-0', !isTop && 'pointer-events-none')}
                  style={{ zIndex: 10 - depth }}
                  initial={false}
                  animate={{
                    scale: 1 - depth * 0.036,
                    y: depth * -15,
                    rotate: isTop ? 0 : tilt[depth % tilt.length],
                    opacity: depth > 2 ? 0 : 1 - depth * 0.12,
                  }}
                  transition={{ duration: reduce ? 0 : 0.65, ease: [0.42, 0, 0, 1] }}
                >
                  <motion.div
                    className={cn(
                      'pdeck-card-frame flex h-full w-full flex-col overflow-hidden',
                      isTop && 'cursor-grab touch-pan-y active:cursor-grabbing'
                    )}
                    style={isTop ? { x, rotate } : undefined}
                    drag={isTop && !leaving ? 'x' : false}
                    dragMomentum={false}
                    onDragStart={isTop ? onDragStart : undefined}
                    onDragEnd={isTop ? onDragEnd : undefined}
                  >
                    {/* Card top chrome bar */}
                    <div className="pdeck-card-bar flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-block size-2 rounded-full bg-[#FF7A2F]" />
                        <span className="text-[11.5px] font-semibold tracking-[0.08em] text-[#6E6A64] uppercase">
                          Blueprint {String(id + 1).padStart(2, '0')} — {p.title}
                        </span>
                      </div>

                      {isTop && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            openInspector();
                          }}
                          aria-label={`Expand ${p.title} diagram`}
                          className="pdeck-expand-btn inline-flex cursor-pointer items-center gap-1.5"
                        >
                          <Maximize2 className="size-3.5" strokeWidth={1.8} />
                          <span>Inspect Fullscreen</span>
                        </button>
                      )}
                    </div>

                    {/* Complete, uncropped architecture diagram */}
                    <div
                      onClick={() => {
                        if (isTop && !dragged.current) openInspector();
                      }}
                      className="pdeck-card-canvas relative flex min-h-0 flex-1 items-center justify-center overflow-hidden"
                    >
                      <img
                        src={p.src}
                        alt={p.title}
                        draggable={false}
                        className="max-h-full max-w-full object-contain transition-transform duration-300"
                      />
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
        </div>
      </div>

      {/* Fullscreen Zoomable Diagram Inspector Modal */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} fullscreen view`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#F8F7F3]/96 backdrop-blur-md"
          >
            <div className="pdeck-modal-bar flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 items-center rounded-full bg-[#FF7A2F]/12 px-3 text-[12px] font-semibold text-[#FF7A2F]">
                  {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#171717]">{current.title}</h3>
                  <p className="text-[12.5px] text-[#6E6A64]">{current.place}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous diagram"
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-[#171717] hover:border-[#FF7A2F]"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => next(1)}
                  aria-label="Next diagram"
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-[#171717] hover:border-[#FF7A2F]"
                >
                  <ArrowRight className="size-4" />
                </button>

                <div className="mx-1 h-5 w-px bg-black/10" />

                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-[#171717] hover:border-[#FF7A2F] disabled:opacity-40"
                >
                  <ZoomOut className="size-4" />
                </button>
                <span className="min-w-[3.5rem] text-center text-[13px] font-semibold tabular-nums text-[#171717]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-[#171717] hover:border-[#FF7A2F] disabled:opacity-40"
                >
                  <ZoomIn className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="grid size-9 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-[#171717] hover:border-[#FF7A2F]"
                >
                  <Minimize2 className="size-4" />
                </button>

                <div className="mx-1 h-5 w-px bg-black/10" />

                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Close fullscreen view"
                  className="grid size-9 cursor-pointer place-items-center rounded-lg bg-[#171717] text-white hover:bg-[#FF7A2F]"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="pdeck-modal-body flex flex-1 items-center justify-center overflow-auto">
              <div
                className="flex items-center justify-center rounded-2xl border border-black/10 bg-white p-4 shadow-xl transition-all duration-200 sm:p-6"
                style={{
                  width: zoom > 1 ? `${zoom * 90}%` : '100%',
                  maxWidth: zoom > 1 ? 'none' : '1360px',
                }}
              >
                <img
                  src={current.src}
                  alt={current.title}
                  className="h-auto max-h-[80dvh] w-full object-contain"
                  style={zoom > 1 ? { maxHeight: 'none' } : undefined}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default PhotoDeck;
