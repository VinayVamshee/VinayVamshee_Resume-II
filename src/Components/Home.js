import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useRef,
  useMemo
} from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform
} from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { trackDownloadCV } from '../analytics';
import vinayvamsheeResume from './Vinay Vamshee Resume.pdf';
import vinayvamshee from './Images/VinayVamshee.png';

// Run fresh on initial load/reload; skip when navigating back inside the SPA
let introPlayedThisVisit = false;

function checkReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getViewportMode() {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth <= 576) return 'mobile';
  if (window.innerWidth <= 992) return 'tablet';
  return 'desktop';
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Single-DOM character reveal: reserves exact line wrapping via CSS `visibility: hidden`
 * on untyped glyphs and places a zero-width caret right after the active glyph.
 */
function RevealText({ text, active, instant, speedMs = 24, delayMs = 0, showCaret = true }) {
  const [count, setCount] = useState(() => (instant ? text.length : 0));

  useEffect(() => {
    if (instant || checkReducedMotion()) {
      setCount(text.length);
      return undefined;
    }
    if (!active) {
      setCount(0);
      return undefined;
    }

    setCount(0);
    let intervalId = null;
    const startTimer = window.setTimeout(() => {
      let current = 0;
      intervalId = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= text.length) {
          window.clearInterval(intervalId);
        }
      }, speedMs);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [text, active, instant, speedMs, delayMs]);

  const wordsAndSpaces = useMemo(() => {
    const tokens = [];
    let cursorIdx = 0;
    text.split(/( +)/).forEach((part) => {
      if (!part) return;
      tokens.push({
        text: part,
        start: cursorIdx,
        isSpace: /^ +$/.test(part)
      });
      cursorIdx += part.length;
    });
    return tokens;
  }, [text]);

  if (instant) {
    return text;
  }

  const isTyping = active && count < text.length;

  return (
    <span className="rt-root" aria-label={text}>
      <span aria-hidden="true">
        {wordsAndSpaces.map((token, tIdx) => {
          if (token.isSpace) {
            return (
              <React.Fragment key={`s-${tIdx}`}>
                {token.text.split('').map((ch, cIdx) => {
                  const gIdx = token.start + cIdx;
                  const visible = gIdx < count;
                  return (
                    <span key={gIdx} className={visible ? 'rt-ch is-on' : 'rt-ch is-off'}>
                      {ch}
                    </span>
                  );
                })}
              </React.Fragment>
            );
          }

          return (
            <span key={`w-${tIdx}`} className="rt-word">
              {token.text.split('').map((ch, cIdx) => {
                const gIdx = token.start + cIdx;
                const visible = gIdx < count;
                const showInlineCaret = showCaret && isTyping && gIdx === count - 1;
                return (
                  <React.Fragment key={gIdx}>
                    <span className={visible ? 'rt-ch is-on' : 'rt-ch is-off'}>{ch}</span>
                    {showInlineCaret && (
                      <span className="rt-caret-anchor">
                        <span className="type-caret-float" />
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </span>
          );
        })}
      </span>
    </span>
  );
}

function StudioCursor({
  cursor,
  target,
  isClicking,
  origin,
  introRunId,
  step,
  wrapperW,
  wrapperH,
  dragX,
  dragY,
  isFetching
}) {
  const endX = Array.isArray(target.x) ? target.x[target.x.length - 1] : target.x;
  const endY = Array.isArray(target.y) ? target.y[target.y.length - 1] : target.y;
  const flipRight = endX > wrapperW - 118;
  const flipBottom = endY > wrapperH - 56;

  const cursorClass = [
    'blueprint-cursor',
    flipRight ? 'is-flipped-right' : '',
    flipBottom ? 'is-flipped-bottom' : '',
    isFetching ? 'is-carrying-badge' : ''
  ]
    .filter(Boolean)
    .join(' ');

  if (isFetching && dragX && dragY) {
    return (
      <motion.div
        className={cursorClass}
        style={{ '--cursor-accent': cursor.color, x: dragX, y: dragY }}
        animate={{ scale: isClicking ? 0.85 : 1 }}
        exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.25 } }}
      >
        <svg
          className="blueprint-cursor-svg"
          width="20"
          height="22"
          viewBox="0 0 20 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.5 1.8L17.4 10.6L10.3 12.2L7.3 19.2L2.5 1.8Z"
            fill={cursor.color}
            stroke="#09090b"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <span className="blueprint-cursor-tag">{cursor.label}</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cursorClass}
      style={{ '--cursor-accent': cursor.color }}
      initial={{ x: origin.x, y: origin.y, opacity: 0, scale: 0.45 }}
      animate={{
        x: target.x,
        y: target.y,
        opacity: target.opacity ?? 1,
        scale: isClicking ? [1, 0.72, 1.08, 1] : 1
      }}
      exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.25 } }}
      transition={{
        x: {
          duration: target.dur ?? 0.42,
          times: target.times,
          ease: target.linear ? 'linear' : [0.22, 1, 0.36, 1]
        },
        y: {
          duration: target.dur ?? 0.42,
          times: target.times,
          ease: target.linear ? 'linear' : [0.22, 1, 0.36, 1]
        },
        opacity: { duration: 0.22 },
        scale: { duration: 0.34, times: [0, 0.28, 0.68, 1] }
      }}
    >
      <svg
        className="blueprint-cursor-svg"
        width="20"
        height="22"
        viewBox="0 0 20 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.5 1.8L17.4 10.6L10.3 12.2L7.3 19.2L2.5 1.8Z"
          fill={cursor.color}
          stroke="#09090b"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <span className="blueprint-cursor-tag">{cursor.label}</span>
      {isClicking && (
        <span key={`${introRunId}-${cursor.id}-${step}`} className="blueprint-tap-waves">
          <span className="blueprint-click-ring" />
          <span className="blueprint-click-ring secondary" />
          <span className="blueprint-click-spark" />
        </span>
      )}
    </motion.div>
  );
}

const STUDIO_CURSORS = [
  { id: 'architect', label: 'Architect', color: '#00f2fe' },
  { id: 'type', label: 'Typography', color: '#a100ff' },
  { id: 'ui', label: 'UI Builder', color: '#3b82f6' },
  { id: 'motion', label: 'Canvas', color: '#10b981', desktopOnly: true }
];

/*
  Full 21-step multi-agent studio choreography (~11.1s total):
  0..2   : Center portrait pop -> Name emerge -> Cursors burst & Portrait docks
  3..6   : Portrait background Card #1 (flat -> tilted -10deg) & Border #2 (flat -> tilted -5deg) align dynamically
           while Tag & Headline are boxed & typed
  7..10  : Headline & Subtext styled; Buttons wireframe -> dark fill -> typed -> colorized interactive
  11..13 : Deeper scroll down onto lower Stats -> 1 container -> splits into 3 cols -> 3 cursors type values
  14..17 : 3 experimental "wrong" color palette clicks -> 4th click locks Final Cyan/White/Purple + Portrait electric blue fill
  18..19 : Canvas cursor finds the 2 closest floating background tech cards and drags them sequentially near portrait to glow
  20     : Release dragged pills into natural float & cursors exit
*/
const STEP_SCHEDULE = [
  [500, 1],
  [1150, 2],
  [1700, 3],
  [2150, 4],
  [2650, 5],
  [3180, 6],
  [3780, 7],
  [4420, 8],
  [4880, 9],
  [5340, 10],
  [5800, 11],
  [6320, 12],
  [6660, 13],
  [7380, 14],
  [7800, 15],
  [8220, 16],
  [8680, 17],
  [9180, 18],
  [10180, 19],
  [11120, 20]
];

export default function Home() {
  const [introRunId, setIntroRunId] = useState(0);
  const [viewportMode, setViewportMode] = useState(getViewportMode);
  const [skipOnMount, setSkipOnMount] = useState(() =>
    introPlayedThisVisit || checkReducedMotion()
  );
  const [step, setStep] = useState(() =>
    introPlayedThisVisit || checkReducedMotion() ? 20 : 0
  );

  // Live DOM refs so cursors track actual glyphs & cards across viewports
  const wrapperRef = useRef(null);
  const gridRef = useRef(null);
  const tagRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);
  const statsRef = useRef(null);
  const stat1NumRef = useRef(null);
  const stat1LabelRef = useRef(null);
  const stat2NumRef = useRef(null);
  const stat2LabelRef = useRef(null);
  const stat3NumRef = useRef(null);
  const stat3LabelRef = useRef(null);
  const portraitRef = useRef(null);

  const [targets, setTargets] = useState(null);
  const [dockVector, setDockVector] = useState({ x: 0, y: 0, scale: 1 });
  const timersRef = useRef([]);
  const fetchRafRef = useRef(null);
  const fetchedBadgesRef = useRef([]);

  // Lockstep 60fps MotionValues driving the cursor carrying floating space badges
  const fetchX = useMotionValue(0);
  const fetchY = useMotionValue(0);

  // Desktop subtle 3D spring portrait tilt
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 165, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 165, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const stopFetchRaf = useCallback(() => {
    if (fetchRafRef.current !== null) {
      window.cancelAnimationFrame(fetchRafRef.current);
      fetchRafRef.current = null;
    }
  }, []);

  const measureGeometry = useCallback(() => {
    const wrapEl = wrapperRef.current;
    if (!wrapEl) return;
    const wRect = wrapEl.getBoundingClientRect();
    const winW = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const winH = typeof window !== 'undefined' ? window.innerHeight : 800;

    const pt = (el, px = 0.5, py = 0.5) => {
      if (!el) return { x: wRect.width * 0.5, y: wRect.height * 0.5 };
      const r = el.getBoundingClientRect();
      return {
        x: r.left - wRect.left + r.width * px,
        y: r.top - wRect.top + r.height * py
      };
    };

    const centerInWrapper = {
      x: winW * 0.5 - wRect.left,
      y: winH * 0.5 - wRect.top
    };

    setTargets({
      wrapperW: wRect.width || winW,
      wrapperH: wRect.height || winH,
      center: centerInWrapper,
      tagTL: pt(tagRef.current, 0.04, 0.25),
      tagBR: pt(tagRef.current, 0.94, 0.8),
      tagMid: pt(tagRef.current, 0.5, 0.5),
      titleTL: pt(titleRef.current, 0.02, 0.08),
      titleBR: pt(titleRef.current, 0.94, 0.92),
      titleL1Start: pt(titleRef.current, 0.06, 0.24),
      titleL1End: pt(titleRef.current, 0.88, 0.24),
      titleL2Start: pt(titleRef.current, 0.06, 0.72),
      titleL2End: pt(titleRef.current, 0.88, 0.72),
      titleClick: pt(titleRef.current, 0.45, 0.5),
      descTL: pt(descRef.current, 0.02, 0.08),
      descBR: pt(descRef.current, 0.92, 0.88),
      descWriteStart: pt(descRef.current, 0.05, 0.42),
      descWriteEnd: pt(descRef.current, 0.88, 0.72),
      descClick: pt(descRef.current, 0.48, 0.5),
      buttonsTL: pt(buttonsRef.current, 0.02, 0.12),
      buttonsBR: pt(buttonsRef.current, 0.94, 0.88),
      primaryClick: pt(primaryBtnRef.current, 0.52, 0.52),
      secondaryClick: pt(secondaryBtnRef.current, 0.52, 0.52),
      statsTL: pt(statsRef.current, 0.02, 0.14),
      statsBR: pt(statsRef.current, 0.95, 0.88),
      stat1Num: pt(stat1NumRef.current, 0.5, 0.52),
      stat1Sub: pt(stat1LabelRef.current, 0.65, 0.62),
      stat2Num: pt(stat2NumRef.current, 0.5, 0.52),
      stat2Sub: pt(stat2LabelRef.current, 0.65, 0.62),
      stat3Num: pt(stat3NumRef.current, 0.5, 0.52),
      stat3Sub: pt(stat3LabelRef.current, 0.65, 0.62),
      portraitTL: pt(portraitRef.current, 0.12, 0.16),
      portraitTR: pt(portraitRef.current, 0.88, 0.18),
      portraitBL: pt(portraitRef.current, 0.12, 0.84),
      portraitBR: pt(portraitRef.current, 0.88, 0.86),
      portraitCenter: pt(portraitRef.current, 0.5, 0.52)
    });

    if (portraitRef.current) {
      const pRect = portraitRef.current.getBoundingClientRect();
      setDockVector({
        x: pRect.left + pRect.width * 0.5 - winW * 0.5,
        y: pRect.top + pRect.height * 0.5 - winH * 0.5,
        scale: pRect.height > 0 ? Math.min(1.15, (pRect.height * 0.72) / 220) : 1
      });
    }
  }, []);

  const clearIntroTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const finishIntroImmediately = useCallback(() => {
    clearIntroTimers();
    stopFetchRaf();
    window.__floatingTechGalaxy?.releaseAllScripted?.();
    fetchedBadgesRef.current = [];
    introPlayedThisVisit = true;
    setStep(20);
  }, [clearIntroTimers, stopFetchRaf]);

  /**
   * Lockstep rAF tween: flies Fetcher cursor cleanly to live badge `(badge.centerX, badge.centerY)`,
   * then drags BOTH cursor and badge synchronously onto `(destViewX, destViewY)` beside portrait.
   */
  const runFetchBadgeSequence = useCallback((badge, startCursorWrapper, destViewX, destViewY) => {
    stopFetchRaf();
    const wrapEl = wrapperRef.current;
    const api = window.__floatingTechGalaxy;
    if (!wrapEl || !api || !badge) return;

    const wRect = wrapEl.getBoundingClientRect();
    const flyMs = 280;
    const dragMs = 560;
    const startViewX = startCursorWrapper.x + wRect.left;
    const startViewY = startCursorWrapper.y + wRect.top;
    const t0 = performance.now();

    const frame = (now) => {
      const elapsed = now - t0;
      const liveWRect = wrapperRef.current?.getBoundingClientRect() || wRect;

      if (elapsed < flyMs) {
        const p = easeOutCubic(elapsed / flyMs);
        const vx = startViewX + (badge.centerX - startViewX) * p;
        const vy = startViewY + (badge.centerY - startViewY) * p;
        fetchX.set(vx - liveWRect.left);
        fetchY.set(vy - liveWRect.top);
        fetchRafRef.current = window.requestAnimationFrame(frame);
        return;
      }

      const dragProgress = Math.min((elapsed - flyMs) / dragMs, 1);
      const eased = easeOutCubic(dragProgress);
      const vx = badge.centerX + (destViewX - badge.centerX) * eased;
      const vy = badge.centerY + (destViewY - badge.centerY) * eased;

      fetchX.set(vx - liveWRect.left);
      fetchY.set(vy - liveWRect.top);
      api.setScriptedPosition(badge.id, vx, vy, true);

      if (dragProgress < 1) {
        fetchRafRef.current = window.requestAnimationFrame(frame);
      } else {
        fetchRafRef.current = null;
      }
    };

    fetchRafRef.current = window.requestAnimationFrame(frame);
  }, [fetchX, fetchY, stopFetchRaf]);

  const startIntroSequence = useCallback(() => {
    if (checkReducedMotion()) {
      introPlayedThisVisit = true;
      setStep(20);
      return;
    }
    clearIntroTimers();
    stopFetchRaf();
    window.__floatingTechGalaxy?.releaseAllScripted?.();
    fetchedBadgesRef.current = [];
    measureGeometry();
    setStep(0);

    timersRef.current = STEP_SCHEDULE.map(([delay, nextStep]) =>
      window.setTimeout(() => {
        if (nextStep === 2 || nextStep === 6) {
          measureGeometry();
        }

        // Scroll slightly deeper down onto lower Stats section so values + clicks are comfortably visible
        if (nextStep === 11 && statsRef.current && typeof window !== 'undefined') {
          const sRect = statsRef.current.getBoundingClientRect();
          if (sRect.bottom > window.innerHeight - 96 && typeof window.scrollBy === 'function') {
            try {
              const shift = Math.min(Math.max(sRect.bottom - window.innerHeight + 165, 130), 340);
              window.scrollBy({ top: shift, behavior: 'smooth' });
            } catch (e) {
              // Ignore in JSDOM
            }
          }
          window.setTimeout(() => measureGeometry(), 280);
        }

        // Step 18: smoothly return viewport toward top so Portrait & 2 glowing cards are framed clearly
        if (nextStep === 18) {
          if (typeof window !== 'undefined' && window.scrollY > 16 && typeof window.scrollTo === 'function') {
            try {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (e) {
              // Ignore
            }
          }
          window.setTimeout(() => {
            measureGeometry();
            const pRect = portraitRef.current?.getBoundingClientRect();
            const wRect = wrapperRef.current?.getBoundingClientRect();
            const closest = window.__floatingTechGalaxy?.findClosestTwoToPortrait?.() || [];
            fetchedBadgesRef.current = closest;

            if (pRect && wRect && closest[0]) {
              const startWrap = {
                x: pRect.left - wRect.left + pRect.width * 0.5,
                y: pRect.top - wRect.top + pRect.height * 0.52
              };
              fetchX.set(startWrap.x);
              fetchY.set(startWrap.y);
              const destX = Math.max(75, pRect.left + 12);
              const destY = pRect.top + pRect.height * 0.34;
              runFetchBadgeSequence(closest[0], startWrap, destX, destY);
            }
          }, 220);
        }

        // Step 19: let Badge #1 glow near portrait while cursor grabs Closest Badge #2 onto opposite side
        if (nextStep === 19) {
          const closest = fetchedBadgesRef.current;
          const pRect = portraitRef.current?.getBoundingClientRect();
          const wRect = wrapperRef.current?.getBoundingClientRect();

          if (closest[0]) {
            window.__floatingTechGalaxy?.releaseScripted?.(closest[0].id, -0.1, -0.06);
          }
          if (pRect && wRect && closest[1]) {
            const startWrap = { x: fetchX.get(), y: fetchY.get() };
            const destX = Math.min((window.innerWidth || 1200) - 75, pRect.right - 14);
            const destY = pRect.top + pRect.height * 0.56;
            runFetchBadgeSequence(closest[1], startWrap, destX, destY);
          }
        }

        // Step 20: release second badge gently into free float & wrap up intro
        if (nextStep === 20) {
          stopFetchRaf();
          const closest = fetchedBadgesRef.current;
          if (closest[1]) {
            window.__floatingTechGalaxy?.releaseScripted?.(closest[1].id, 0.14, 0.08);
          }
          fetchedBadgesRef.current = [];
          introPlayedThisVisit = true;
        }

        setStep(nextStep);
      }, delay)
    );
  }, [clearIntroTimers, stopFetchRaf, measureGeometry, fetchX, fetchY, runFetchBadgeSequence]);

  useLayoutEffect(() => {
    measureGeometry();
  }, [measureGeometry]);

  useEffect(() => {
    const onResize = () => {
      setViewportMode(getViewportMode());
      measureGeometry();
    };
    window.addEventListener('resize', onResize, { passive: true });

    let ro = null;
    if (typeof ResizeObserver === 'function' && gridRef.current) {
      ro = new ResizeObserver(() => measureGeometry());
      ro.observe(gridRef.current);
    }

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measureGeometry()).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, [measureGeometry]);

  useEffect(() => {
    if (step === 20 && introRunId === 0) return undefined;
    if (introRunId > 0 || !introPlayedThisVisit) {
      startIntroSequence();
    }
    return () => {
      clearIntroTimers();
      stopFetchRaf();
      window.__floatingTechGalaxy?.releaseAllScripted?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introRunId]);

  useEffect(() => {
    if (step === 20) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        finishIntroImmediately();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [step, finishIntroImmediately]);

  const handleReplayIntro = (e) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        // Ignore in JSDOM
      }
    }
    introPlayedThisVisit = false;
    setSkipOnMount(false);
    setIntroRunId((n) => n + 1);
  };

  const handlePortraitPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || checkReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const isDone = step >= 20;
  const isImmediate = skipOnMount;
  const isCompactLayout = viewportMode !== 'desktop';

  // Hero left gates
  const tagBoxVisible = step >= 3;
  const tagTypingActive = step >= 4;
  const tagStyled = step >= 5;

  const titleBoxVisible = step >= 4;
  const titleLine1Active = step >= 5;
  const titleLine2Active = step >= 6;
  const titleStyled = step >= 7;

  const descBoxVisible = step >= 6;
  const descTypingActive = step >= 7;
  const descStyled = step >= 8;

  const buttonsBoxVisible = step >= 8;
  const buttonsDarkFilled = step >= 9;
  const buttonsTypingActive = step >= 9;
  const buttonsPainted = step >= 10;

  const statsBoxVisible = step >= 11;
  const statsSplit = step >= 12;
  const statsTypingActive = step >= 13;
  const statsPainted = step >= 17;
  const statsPaletteClass =
    step < 14
      ? 'is-wireframe'
      : step === 14
        ? 'is-palette-try-1'
        : step === 15
          ? 'is-palette-try-2'
          : step === 16
            ? 'is-palette-try-3'
            : 'is-painted';

  const statsClickLabel =
    step === 14
      ? 'Try #1: Warm Tone'
      : step === 15
        ? 'Try #2: Neon Mint'
        : step === 16
          ? 'Try #3: High Contrast'
          : step === 17
            ? 'Final ✓ Cyan & Purple'
            : '';

  // Portrait staged construction gates (person arrives first -> Box 1 upright -> tilt -10° -> Border 2 upright -> tilt -5° -> color fill)
  const portraitVisible = step >= 2;
  const portraitCardSpawned = step >= 3;
  const portraitCardTilted = step >= 4;
  const portraitOutlineSpawned = step >= 5;
  const portraitOutlineTilted = step >= 6;
  const portraitPainted = step >= 17;

  const portraitClasses = [
    'out-of-box-wrapper',
    'figma-box',
    portraitVisible && !portraitPainted ? 'is-wireframe' : '',
    portraitVisible && !portraitCardSpawned ? 'is-card-hidden' : '',
    portraitCardSpawned && !portraitCardTilted ? 'is-card-flat' : '',
    portraitVisible && !portraitOutlineSpawned ? 'is-outline-hidden' : '',
    portraitOutlineSpawned && !portraitOutlineTilted ? 'is-outline-flat' : '',
    portraitPainted && (step === 17 || step === 18 || step === 19) ? 'is-color-flash' : '',
    step === 4 || step === 6 || step === 17 ? 'is-tap-react' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const portraitToast =
    step === 4
      ? 'Card Tilt: -10°'
      : step === 6
        ? 'Border Tilt: -5°'
        : step === 17
          ? 'Accent: Electric Blue'
          : '';

  const showCenterPortal = step <= 2;
  const showCursors = step >= 2 && step <= 19 && targets !== null;

  const getCursorState = (id) => {
    if (!targets) return { target: { x: 0, y: 0, opacity: 0 }, clicking: false };
    const {
      wrapperW,
      wrapperH,
      tagTL,
      tagBR,
      tagMid,
      titleTL,
      titleBR,
      titleL1Start,
      titleL1End,
      titleL2Start,
      titleL2End,
      titleClick,
      descTL,
      descBR,
      descWriteStart,
      descWriteEnd,
      descClick,
      buttonsTL,
      buttonsBR,
      primaryClick,
      secondaryClick,
      statsTL,
      statsBR,
      stat1Num,
      stat1Sub,
      stat2Num,
      stat2Sub,
      stat3Num,
      stat3Sub,
      portraitTL,
      portraitTR,
      portraitBL,
      portraitBR,
      portraitCenter
    } = targets;

    const isStatClickStep = step >= 14 && step <= 17;
    const isFetchPhase = step === 18 || step === 19;

    // 1. ARCHITECT (Cyan): Tag -> Desc -> Stats Outer Box -> Stat 1 -> (on compact/mobile: fetches 2 glowing badges!)
    if (id === 'architect') {
      if (isCompactLayout && isFetchPhase) {
        return { target: portraitCenter, clicking: false, fetching: true };
      }
      if (step === 2) return { target: tagTL, clicking: false };
      if (step === 3) return { target: { ...tagBR, dur: 0.4 }, clicking: false };
      if (step === 4) {
        return {
          target: { x: [tagTL.x, tagBR.x], y: [tagMid.y, tagMid.y], dur: 0.44, linear: true },
          clicking: false
        };
      }
      if (step === 5) return { target: tagMid, clicking: true };
      if (step === 6) {
        return {
          target: { x: [descTL.x, descBR.x], y: [descTL.y, descBR.y], dur: 0.42 },
          clicking: false
        };
      }
      if (step === 7) {
        return {
          target: { x: [descWriteStart.x, descWriteEnd.x], y: [descWriteStart.y, descWriteEnd.y], dur: 0.54, linear: true },
          clicking: false
        };
      }
      if (step === 8) return { target: descClick, clicking: true };
      if (step === 9) return { target: descTL, clicking: false };
      if (step === 10) return { target: statsTL, clicking: false };
      if (step === 11) {
        return {
          target: { x: [statsTL.x, statsBR.x], y: [statsTL.y, statsBR.y], dur: 0.4 },
          clicking: false
        };
      }
      if (step === 12) return { target: stat1Num, clicking: false };
      if (step === 13) {
        return {
          target: { x: [stat1Num.x, stat1Sub.x], y: [stat1Num.y, stat1Sub.y], dur: 0.56, linear: true },
          clicking: false
        };
      }
      if (isStatClickStep) return { target: stat1Num, clicking: true };
      if (step >= 18) return { target: { x: -100, y: -40, opacity: 0 }, clicking: false };
      return { target: { x: -100, y: -40, opacity: 0 }, clicking: false };
    }

    // 2. TYPOGRAPHY (Purple): Headline -> Buttons -> Stat 2 (4 clicks)
    if (id === 'type') {
      if (step === 2 || step === 3) return { target: titleTL, clicking: false };
      if (step === 4) {
        return {
          target: { x: [titleTL.x, titleBR.x], y: [titleTL.y, titleBR.y], dur: 0.44 },
          clicking: false
        };
      }
      if (step === 5) {
        return {
          target: { x: [titleL1Start.x, titleL1End.x], y: [titleL1Start.y, titleL1End.y], dur: 0.44, linear: true },
          clicking: false
        };
      }
      if (step === 6) {
        return {
          target: { x: [titleL2Start.x, titleL2End.x], y: [titleL2Start.y, titleL2End.y], dur: 0.5, linear: true },
          clicking: false
        };
      }
      if (step === 7) return { target: titleClick, clicking: true };
      if (step === 8) return { target: { ...buttonsTL, dur: 0.36 }, clicking: false };
      if (step === 9) return { target: secondaryClick, clicking: false };
      if (step === 10) return { target: secondaryClick, clicking: true };
      if (step === 11) return { target: titleL2Start, clicking: false };
      if (step === 12) return { target: stat2Num, clicking: false };
      if (step === 13) {
        return {
          target: { x: [stat2Num.x, stat2Sub.x], y: [stat2Num.y, stat2Sub.y], dur: 0.56, linear: true },
          clicking: false
        };
      }
      if (isStatClickStep) return { target: stat2Num, clicking: true };
      return { target: { x: -100, y: wrapperH + 50, opacity: 0 }, clicking: false };
    }

    // 3. UI BUILDER (Blue): Assists Portrait Tilt (on compact) -> Buttons -> Stat 3 (4 clicks)
    if (id === 'ui') {
      if (step === 2) return { target: isCompactLayout ? portraitTL : descWriteStart, clicking: false };
      if (step === 3) return { target: isCompactLayout ? portraitBR : descTL, clicking: false };
      if (step === 4) return { target: isCompactLayout ? portraitTR : descWriteStart, clicking: false };
      if (step === 5) return { target: isCompactLayout ? portraitBL : buttonsTL, clicking: false };
      if (step === 6) return { target: isCompactLayout ? portraitCenter : buttonsTL, clicking: isCompactLayout };
      if (step === 7) return { target: buttonsTL, clicking: false };
      if (step === 8) {
        return {
          target: { x: [buttonsTL.x, buttonsBR.x], y: [buttonsTL.y, buttonsBR.y], dur: 0.4 },
          clicking: false
        };
      }
      if (step === 9) return { target: primaryClick, clicking: true };
      if (step === 10) return { target: primaryClick, clicking: true };
      if (step === 11 || step === 12) return { target: stat3Num, clicking: false };
      if (step === 13) {
        return {
          target: { x: [stat3Num.x, stat3Sub.x], y: [stat3Num.y, stat3Sub.y], dur: 0.56, linear: true },
          clicking: false
        };
      }
      if (isStatClickStep) return { target: stat3Num, clicking: true };
      return { target: { x: wrapperW + 80, y: wrapperH + 50, opacity: 0 }, clicking: false };
    }

    // 4. CANVAS (Emerald, desktop): Draws Box 1 -> Tilts -10° -> Draws Border 2 -> Tilts -5° -> Paints Blue -> Fetches 2 closest space badges!
    if (isFetchPhase) {
      return { target: portraitCenter, clicking: false, fetching: true };
    }
    if (step === 2) return { target: portraitTL, clicking: false };
    if (step === 3) return { target: { ...portraitBR, dur: 0.42 }, clicking: false };
    if (step === 4) return { target: portraitTR, clicking: true };
    if (step === 5) return { target: portraitBL, clicking: false };
    if (step === 6) return { target: portraitTR, clicking: true };
    if (step >= 7 && step <= 16) return { target: portraitCenter, clicking: false };
    if (step === 17) return { target: portraitCenter, clicking: true };
    return { target: { x: wrapperW + 80, y: -40, opacity: 0 }, clicking: false };
  };

  const visibleCursors = isCompactLayout
    ? STUDIO_CURSORS.filter((c) => !c.desktopOnly)
    : STUDIO_CURSORS;

  const heroTitleMode = !titleBoxVisible
    ? 'is-hidden'
    : !titleStyled
      ? 'is-wireframe'
      : 'is-painted';

  return (
    <>
      <Helmet>
        <title>Vinay Vamshee | Full-Stack SaaS Engineer &amp; Salesforce Developer</title>
        <meta
          name="description"
          content="Pechetti Vinay Vamshee — Full-Stack SaaS Engineer, Certified Salesforce Developer, and Solutions Architect. Building multi-tenant platforms, desktop exam software, and scalable cloud systems."
        />
        <meta property="og:title" content="Vinay Vamshee | Full-Stack SaaS Engineer & Salesforce Developer" />
        <meta
          property="og:description"
          content="Engineering multi-tenant SaaS platforms, offline desktop exam software, and certified Salesforce cloud solutions."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://vinayvamsheeresume.vercel.app" />
        <link rel="canonical" href="https://vinayvamsheeresume.vercel.app" />
      </Helmet>

      <div
        ref={wrapperRef}
        className={`hero-wrapper${!isDone ? ' is-building' : ''}`}
        onClick={!isDone ? finishIntroImmediately : undefined}
      >
        <div className="noise-overlay" />
        <div className="ambient-glow">
          <div className="glow-1" />
          <div className="glow-2" />
        </div>

        {/* Center Portrait Pop-Out -> Name Emerges Below -> Glides with gentle tilt into Hero Slot */}
        <AnimatePresence>
          {showCenterPortal && (
            <motion.div
              className="hero-center-portal"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.24 } }}
              aria-hidden="true"
            >
              <motion.div
                className="center-portal-stack"
                initial={{ x: 0, y: 0, scale: 0.44, rotate: 0, opacity: 0 }}
                animate={
                  step === 2
                    ? {
                        x: dockVector.x,
                        y: dockVector.y,
                        scale: dockVector.scale,
                        rotate: -4,
                        opacity: [1, 1, 0]
                      }
                    : { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: step === 2 ? 0.5 : 0.45,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                <div className="center-portal-card">
                  <span className="identity-corner tl" />
                  <span className="identity-corner tr" />
                  <span className="identity-corner bl" />
                  <span className="identity-corner br" />
                  <img src={vinayvamshee} alt="" className="center-portal-img" draggable="false" />
                </div>

                <motion.div
                  className="center-name-drawer"
                  initial={{ y: -22, opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                  animate={
                    step >= 1
                      ? {
                          y: 0,
                          opacity: step === 2 ? 0 : 1,
                          clipPath: 'inset(0 0 0% 0)'
                        }
                      : { y: -22, opacity: 0, clipPath: 'inset(0 0 100% 0)' }
                  }
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="center-name-title">
                    <RevealText text="Vinay Vamshee" active={step >= 1} instant={isImmediate} speedMs={28} />
                  </span>
                  <span className="center-name-sub">launching builder agents...</span>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Out-of-flow floating Skip / Replay Pill */}
        <button
          type="button"
          className={isDone ? 'intro-floating-control is-replay' : 'intro-floating-control'}
          onClick={
            isDone
              ? handleReplayIntro
              : (e) => {
                  e.stopPropagation();
                  finishIntroImmediately();
                }
          }
          title={isDone ? 'Replay live UI build animation' : 'Skip UI build animation'}
        >
          {isDone ? '↻ Replay Build' : 'Skip Build →'}
        </button>

        {/* Multiplayer Builder Cursors */}
        <AnimatePresence>
          {showCursors && (
            <div className="blueprint-cursors-layer" aria-hidden="true">
              {visibleCursors.map((cursor) => {
                const { target, clicking, fetching } = getCursorState(cursor.id);
                return (
                  <StudioCursor
                    key={`${introRunId}-${cursor.id}`}
                    cursor={cursor}
                    target={target}
                    isClicking={clicking}
                    origin={targets.center}
                    introRunId={introRunId}
                    step={step}
                    wrapperW={targets.wrapperW}
                    wrapperH={targets.wrapperH}
                    dragX={fetching ? fetchX : null}
                    dragY={fetching ? fetchY : null}
                    isFetching={Boolean(fetching)}
                  />
                );
              })}
            </div>
          )}
        </AnimatePresence>

        <div className="hero-grid" ref={gridRef}>
          <div className="hero-left">
            <motion.div
              ref={tagRef}
              className={`hero-tag figma-box${tagBoxVisible && !tagStyled ? ' is-wireframe' : ''}${tagStyled ? ' is-painted' : ''}${step === 5 ? ' is-tap-react' : ''}`}
              initial={false}
              animate={{
                opacity: tagBoxVisible ? 1 : 0,
                clipPath: tagBoxVisible ? 'inset(-16px -14px -14px -14px)' : 'inset(0 100% 100% 0)'
              }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="figma-node tl" aria-hidden="true" />
              <span className="figma-node tr" aria-hidden="true" />
              <span className="figma-node bl" aria-hidden="true" />
              <span className="figma-node br" aria-hidden="true" />
              {step === 5 && (
                <span className="tap-style-toast" aria-hidden="true">
                  Fill: #00F2FE
                </span>
              )}
              <RevealText
                key={`tag-${introRunId}`}
                text="Full-Stack SaaS Engineer • Salesforce Developer (Certified) • Solutions Architect"
                active={tagTypingActive}
                instant={isImmediate}
                speedMs={5}
              />
            </motion.div>

            <motion.h1
              ref={titleRef}
              className={`hero-title figma-box ${heroTitleMode}${step === 7 ? ' is-tap-react' : ''}`}
              initial={false}
              animate={{
                opacity: titleBoxVisible ? 1 : 0,
                clipPath: titleBoxVisible ? 'inset(-28px -14px -14px -14px)' : 'inset(0 100% 100% 0)'
              }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="figma-frame-label" aria-hidden="true">
                {titleStyled ? 'Outfit 900 • Final' : 'Text.Box • Draft Wireframe'}
              </span>
              {step === 7 && (
                <span className="tap-style-toast" aria-hidden="true">
                  Font: Outfit 900
                </span>
              )}
              <span className="figma-node tl" aria-hidden="true" />
              <span className="figma-node tr" aria-hidden="true" />
              <span className="figma-node bl" aria-hidden="true" />
              <span className="figma-node br" aria-hidden="true" />

              <RevealText
                key={`h1a-${introRunId}`}
                text="Creating enterprise software"
                active={titleLine1Active}
                instant={isImmediate}
                speedMs={14}
                showCaret={titleLine1Active && !titleLine2Active}
              />
              <br />
              <RevealText
                key={`h1b-${introRunId}`}
                text="with exceptional user experiences."
                active={titleLine2Active}
                instant={isImmediate}
                speedMs={14}
                showCaret={!titleStyled && titleLine2Active}
              />
            </motion.h1>

            <motion.p
              ref={descRef}
              className={`hero-desc figma-box${descBoxVisible && !descStyled ? ' is-wireframe' : ''}${descStyled ? ' is-painted' : ''}${step === 8 ? ' is-tap-react' : ''}`}
              initial={false}
              animate={{
                opacity: descBoxVisible ? 1 : 0,
                clipPath: descBoxVisible ? 'inset(-22px -12px -12px -12px)' : 'inset(0 100% 100% 0)'
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="figma-frame-label" aria-hidden="true">
                Subtext.Block
              </span>
              {step === 8 && (
                <span className="tap-style-toast" aria-hidden="true">
                  Inter • 400
                </span>
              )}
              <span className="figma-node tl" aria-hidden="true" />
              <span className="figma-node tr" aria-hidden="true" />
              <span className="figma-node bl" aria-hidden="true" />
              <span className="figma-node br" aria-hidden="true" />
              <RevealText
                key={`desc-${introRunId}`}
                text="Engineering multi-tenant SaaS platforms, desktop examination software, and certified Salesforce cloud solutions. I turn complex workflows into clean, reliable software."
                active={descTypingActive}
                instant={isImmediate}
                speedMs={3}
              />
            </motion.p>

            <motion.div
              ref={buttonsRef}
              className={`hero-buttons figma-box${buttonsBoxVisible && !buttonsDarkFilled ? ' is-wireframe-outline' : ''}${buttonsDarkFilled && !buttonsPainted ? ' is-dark-fill' : ''}${buttonsPainted ? ' is-painted' : ''}${step === 10 ? ' is-clickable-pop is-tap-react' : ''}`}
              initial={false}
              animate={{
                opacity: buttonsBoxVisible ? 1 : 0,
                clipPath: buttonsBoxVisible ? 'inset(-18px -14px -14px -14px)' : 'inset(0 100% 100% 0)'
              }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="figma-node tl" aria-hidden="true" />
              <span className="figma-node tr" aria-hidden="true" />
              <span className="figma-node bl" aria-hidden="true" />
              <span className="figma-node br" aria-hidden="true" />
              {step === 10 && (
                <span className="tap-style-toast" aria-hidden="true">
                  State: Interactive
                </span>
              )}

              <NavLink ref={primaryBtnRef} to="/Projects" className="btn-primary">
                <RevealText
                  key={`btn1-${introRunId}`}
                  text="View Showcase"
                  active={buttonsTypingActive}
                  instant={isImmediate}
                  speedMs={22}
                />
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </NavLink>
              <a
                ref={secondaryBtnRef}
                href={vinayvamsheeResume}
                download="Vinay_Vamshee_Resume.pdf"
                className="btn-secondary"
                onClick={() => trackDownloadCV('home')}
              >
                <RevealText
                  key={`btn2-${introRunId}`}
                  text="Download CV"
                  active={buttonsTypingActive}
                  instant={isImmediate}
                  speedMs={24}
                />
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M7.5 2C7.77614 2 8 2.22386 8 2.5V8.29289L10.1464 6.14645C10.3417 5.95118 10.6583 5.95118 10.8536 6.14645C11.0488 6.34171 11.0488 6.65829 10.8536 6.85355L7.85355 9.85355C7.65829 10.0488 7.34171 10.0488 7.15355 9.85355L4.14645 6.85355C3.95118 6.65829 3.95118 6.34171 4.14645 6.14645C4.34171 5.95118 4.65829 5.95118 4.85355 6.14645L7 8.29289V2.5C7 2.22386 7.22386 2 7.5 2ZM2 11.5C2 11.2239 2.22386 11 2.5 11H12.5C12.7761 11 13 11.2239 13 11.5C13 11.7761 12.7761 12 12.5 12H2.5C2.22386 12 2 11.7761 2 11.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </a>
            </motion.div>

            <motion.div
              ref={statsRef}
              className={`hero-stats figma-box ${statsPaletteClass}${statsSplit && !statsPainted ? ' is-split' : ''}${step === 14 || step === 16 ? ' is-tap-react' : step === 15 || step === 17 ? ' is-tap-react-alt' : ''}`}
              initial={false}
              animate={{
                opacity: statsBoxVisible ? 1 : 0,
                clipPath: statsBoxVisible ? 'inset(-24px -12px -12px -12px)' : 'inset(0 100% 0 0)'
              }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="figma-frame-label" aria-hidden="true">
                Metrics.Grid • {statsSplit ? '3 Columns' : '1 Container'}
              </span>
              {statsClickLabel && (
                <span key={`stat-toast-${step}`} className="tap-style-toast" aria-hidden="true">
                  {statsClickLabel}
                </span>
              )}
              <span className="figma-node tl" aria-hidden="true" />
              <span className="figma-node tr" aria-hidden="true" />
              <span className="figma-node bl" aria-hidden="true" />
              <span className="figma-node br" aria-hidden="true" />

              {statsSplit && !statsPainted && (
                <>
                  <motion.span
                    className="stats-split-divider col-1"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                  />
                  <motion.span
                    className="stats-split-divider col-2"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.28, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="stat-item">
                <span className="stat-num cyan" ref={stat1NumRef}>
                  <RevealText
                    key={`st1v-${introRunId}`}
                    text="7"
                    active={statsTypingActive}
                    instant={isImmediate}
                    speedMs={65}
                    showCaret={false}
                  />
                </span>
                <span className="stat-label" ref={stat1LabelRef}>
                  <RevealText
                    key={`st1l-${introRunId}`}
                    text="Platforms Built"
                    active={statsTypingActive}
                    instant={isImmediate}
                    speedMs={20}
                    delayMs={190}
                  />
                </span>
              </div>

              <div className="stat-item">
                <span className="stat-num" ref={stat2NumRef}>
                  <RevealText
                    key={`st2v-${introRunId}`}
                    text="1"
                    active={statsTypingActive}
                    instant={isImmediate}
                    speedMs={65}
                    showCaret={false}
                  />
                </span>
                <span className="stat-label" ref={stat2LabelRef}>
                  <RevealText
                    key={`st2l-${introRunId}`}
                    text="Published Patent Application"
                    active={statsTypingActive}
                    instant={isImmediate}
                    speedMs={13}
                    delayMs={190}
                  />
                </span>
              </div>

              <div className="stat-item">
                <span className="stat-num purple" ref={stat3NumRef}>
                  <RevealText
                    key={`st3v-${introRunId}`}
                    text="160K+"
                    active={statsTypingActive}
                    instant={isImmediate}
                    speedMs={45}
                    showCaret={false}
                  />
                </span>
                <span className="stat-label" ref={stat3LabelRef}>
                  <RevealText
                    key={`st3l-${introRunId}`}
                    text="Lines in SSS"
                    active={statsTypingActive}
                    instant={isImmediate}
                    speedMs={20}
                    delayMs={200}
                  />
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hero-right"
            initial={false}
            animate={{ opacity: portraitVisible ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Out of the Box Portrait: staged card & outline build + diagonal tilt */}
            <motion.div
              ref={portraitRef}
              className={portraitClasses}
              id="home-portrait-anchor"
              style={{ rotateX, rotateY, transformPerspective: 950 }}
              onPointerMove={handlePortraitPointerMove}
              onPointerLeave={handlePortraitPointerLeave}
            >
              <span className="figma-frame-label" aria-hidden="true">Component.Portrait</span>
              {portraitToast && (
                <span key={`p-toast-${step}`} className="tap-style-toast portrait-toast" aria-hidden="true">
                  {portraitToast}
                </span>
              )}
              <span className="figma-node tl" aria-hidden="true" />
              <span className="figma-node tr" aria-hidden="true" />
              <span className="figma-node bl" aria-hidden="true" />
              <span className="figma-node br" aria-hidden="true" />

              {/* Frame 2: Tilted Outline Border */}
              <div className="box-frame-outline" />

              {/* Frame 1: Tilted Background Card + Grid Lines */}
              <div className="box-frame-card">
                <div className="box-grid-lines" />
                <div className="box-glow-corner" />
              </div>

              {/* Cutout Portrait Person */}
              <div className="box-person-container">
                <img
                  src={vinayvamshee}
                  alt="Vinay Vamshee"
                  className="box-person-img"
                  draggable="false"
                />
              </div>

              {/* Soft Ambient Radial Aura */}
              <div className="box-ambient-glow" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
