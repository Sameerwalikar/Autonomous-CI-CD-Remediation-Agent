import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const GLASS_CARD_CSS = `
.rwf-glass-card {
  position: relative;
  width: 100%;
  margin-top: 1.5rem;
  border-radius: 1.35rem;
  overflow: hidden;
  padding: 2px;
  background: rgba(23, 23, 23, 0.07);
  box-shadow:
    0 2px 4px rgba(60, 50, 40, 0.04),
    0 22px 48px -24px rgba(90, 78, 62, 0.22);
  transition:
    background-color 350ms ease,
    box-shadow 350ms ease;
}

.rwf-glass-card--main {
  background: rgba(255, 122, 47, 0.28);
  box-shadow:
    0 2px 4px rgba(60, 50, 40, 0.04),
    0 24px 52px -22px rgba(255, 122, 47, 0.26);
}

.rwf-glass-card--pulse {
  background: rgba(255, 122, 47, 0.36);
}

/* Slow, diffused orange blob orbiting behind the frosted glass layer */
.rwf-glass-blob {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 122, 47, 0.55) 0%,
    rgba(255, 154, 92, 0.28) 48%,
    rgba(255, 122, 47, 0) 75%
  );
  opacity: 0.65;
  filter: blur(26px);
  pointer-events: none;
  will-change: transform, opacity;
  animation: rwf-blob-bounce 9s infinite ease-in-out;
  transition: opacity 400ms ease, transform 400ms ease;
}

.rwf-glass-card--main .rwf-glass-blob {
  opacity: 0.85;
  width: 380px;
  height: 380px;
}

.rwf-glass-card--pulse .rwf-glass-blob {
  opacity: 0.95;
}

/* Secondary subtle warm ambient counterweight blob */
.rwf-glass-blob-secondary {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 138, 71, 0.35) 0%,
    rgba(255, 122, 47, 0) 72%
  );
  opacity: 0.5;
  filter: blur(28px);
  pointer-events: none;
  will-change: transform;
  animation: rwf-blob-bounce-reverse 11s infinite ease-in-out;
}

/* Frosted glass surface sitting above the moving blob */
.rwf-glass-bg {
  position: relative;
  z-index: 2;
  width: 100%;
  border-radius: calc(1.35rem - 2px);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  outline: 1.5px solid rgba(255, 255, 255, 0.95);
  padding: 1.5rem;
  overflow: hidden;
}

@media (min-width: 768px) {
  .rwf-glass-bg {
    padding: 2.25rem;
  }
}

@media (min-width: 1280px) {
  .rwf-glass-bg {
    padding: 2.5rem 2.75rem;
  }
}

@keyframes rwf-blob-bounce {
  0% {
    transform: translate(-115%, -105%) translate3d(0, 0, 0);
  }
  25% {
    transform: translate(-115%, -105%) translate3d(130%, 10%, 0);
  }
  50% {
    transform: translate(-115%, -105%) translate3d(120%, 110%, 0);
  }
  75% {
    transform: translate(-115%, -105%) translate3d(10%, 105%, 0);
  }
  100% {
    transform: translate(-115%, -105%) translate3d(0, 0, 0);
  }
}

@keyframes rwf-blob-bounce-reverse {
  0% {
    transform: translate(15%, 5%) translate3d(0, 0, 0);
  }
  33% {
    transform: translate(15%, 5%) translate3d(-120%, 15%, 0);
  }
  66% {
    transform: translate(15%, 5%) translate3d(-90%, -95%, 0);
  }
  100% {
    transform: translate(15%, 5%) translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rwf-glass-blob,
  .rwf-glass-blob-secondary {
    animation: none;
    transform: translate(-50%, -50%);
  }
}
`;

export interface GlassStageCardProps {
  activeKey: string;
  isMain?: boolean;
  id?: string;
  ariaLabelledBy?: string;
  children: ReactNode;
}

/**
 * Reusable animated glassmorphism card wrapping ONLY the active workflow stage's
 * information panel. Remains mounted across stage switches so the diffused orange
 * blob moves continuously behind the frosted glass surface.
 */
export default function GlassStageCard({
  activeKey,
  isMain = false,
  id,
  ariaLabelledBy,
  children,
}: GlassStageCardProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    setPulse(true);
    const timer = window.setTimeout(() => setPulse(false), 420);
    return () => window.clearTimeout(timer);
  }, [activeKey]);

  const cardClass = [
    'rwf-glass-card',
    isMain ? 'rwf-glass-card--main' : '',
    pulse ? 'rwf-glass-card--pulse' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <style>{GLASS_CARD_CSS}</style>
      <div
        role="tabpanel"
        id={id}
        aria-labelledby={ariaLabelledBy}
        className={cardClass}
      >
        <div className="rwf-glass-blob" aria-hidden="true" />
        <div className="rwf-glass-blob-secondary" aria-hidden="true" />
        <div className="rwf-glass-bg">{children}</div>
      </div>
    </>
  );
}
