import React, { useEffect, useRef, useMemo } from 'react';
import {
  FaSalesforce,
  FaReact,
  FaNodeJs,
  FaJs,
  FaHtml5,
  FaPython,
  FaCloud,
  FaDatabase
} from 'react-icons/fa';
import {
  SiMongodb,
  SiExpress
} from 'react-icons/si';

const TECH_ITEMS = [
  { id: 'salesforce', name: 'Salesforce', icon: <FaSalesforce />, color: '#00A1E0', glow: 'rgba(0, 161, 224, 0.85)' },
  { id: 'react', name: 'React', icon: <FaReact />, color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.9)' },
  { id: 'nodejs', name: 'Node.js', icon: <FaNodeJs />, color: '#68A063', glow: 'rgba(104, 160, 99, 0.9)' },
  { id: 'mongodb', name: 'MongoDB', icon: <SiMongodb />, color: '#47A248', glow: 'rgba(71, 162, 72, 0.9)' },
  { id: 'express', name: 'Express', icon: <SiExpress />, color: '#E2E8F0', glow: 'rgba(226, 232, 240, 0.85)' },
  { id: 'javascript', name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.9)' },
  { id: 'html5', name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26', glow: 'rgba(227, 79, 38, 0.9)' },
  { id: 'python', name: 'Python', icon: <FaPython />, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.9)' },
  { id: 'cloud', name: 'Cloud / API', icon: <FaCloud />, color: '#00f2fe', glow: 'rgba(0, 242, 254, 0.95)' },
  { id: 'database', name: 'Database / SQL', icon: <FaDatabase />, color: '#c084fc', glow: 'rgba(192, 132, 252, 0.9)' }
];

const DESKTOP_GLOW_RADIUS = 220;
const MOBILE_GLOW_RADIUS = 135;

export default function FloatingTechGalaxy() {
  const containerRef = useRef(null);
  const elementsRef = useRef([]);

  const isTouchOrMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return coarse || window.innerWidth <= 768;
  }, []);

  const visibleItems = useMemo(
    () => (isTouchOrMobile ? TECH_ITEMS.slice(0, 5) : TECH_ITEMS),
    [isTouchOrMobile]
  );

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const particles = visibleItems.map((item) => {
      const x = Math.random() * Math.max(80, width - 160) + 20;
      const y = Math.random() * Math.max(120, height - 140) + 60;
      const speed = isTouchOrMobile ? 0.16 + Math.random() * 0.2 : 0.25 + Math.random() * 0.45;
      const angle = Math.random() * Math.PI * 2;

      return {
        ...item,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        isDragging: false,
        isScriptedDrag: false,
        dragOffsetX: 0,
        dragOffsetY: 0,
        lastDragX: x,
        lastDragY: y,
        isNear: false,
      };
    });

    // Place initial positions once for reduced motion
    particles.forEach((p, idx) => {
      const el = elementsRef.current[idx];
      if (el) {
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
    });

    if (reducedMotion) {
      return undefined;
    }

    let animationFrameId;

    const tick = () => {
      const currentWidth = window.innerWidth;
      const currentHeight = window.innerHeight;

      const portraitEl = document.getElementById('home-portrait-anchor');
      let portraitCenter = null;
      if (portraitEl) {
        const pRect = portraitEl.getBoundingClientRect();
        if (pRect.bottom > 0 && pRect.top < currentHeight) {
          portraitCenter = {
            x: pRect.left + pRect.width / 2,
            y: pRect.top + pRect.height / 2,
          };
        }
      }

      particles.forEach((p, idx) => {
        const el = elementsRef.current[idx];
        if (!el) return;

        if (!p.isDragging && !p.isScriptedDrag) {
          p.x += p.vx;
          p.y += p.vy;

          const elWidth = el.offsetWidth || 130;
          const elHeight = el.offsetHeight || 42;

          if (p.x <= 15) {
            p.x = 15;
            p.vx = Math.abs(p.vx);
          } else if (p.x + elWidth >= currentWidth - 15) {
            p.x = currentWidth - elWidth - 15;
            p.vx = -Math.abs(p.vx);
          }

          if (p.y <= 65) {
            p.y = 65;
            p.vy = Math.abs(p.vy);
          } else if (p.y + elHeight >= currentHeight - 25) {
            p.y = currentHeight - elHeight - 25;
            p.vy = -Math.abs(p.vy);
          }
        }

        let isNear = false;
        if (portraitCenter) {
          const itemCenterX = p.x + (el.offsetWidth || 130) / 2;
          const itemCenterY = p.y + (el.offsetHeight || 42) / 2;
          const dist = Math.hypot(itemCenterX - portraitCenter.x, itemCenterY - portraitCenter.y);
          const radius = isTouchOrMobile ? MOBILE_GLOW_RADIUS : DESKTOP_GLOW_RADIUS;
          if (dist <= radius) {
            isNear = true;
          }
        }

        if (p.isNear !== isNear) {
          p.isNear = isNear;
          el.classList.toggle('is-near', isNear);
          el.classList.toggle('is-far', !isNear);
        }

        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    // Bridge API allowing Home intro Canvas cursor to locate & pull the 2 closest ambient badges
    const updateBadgeVisualNearness = (p, el) => {
      const portraitEl = document.getElementById('home-portrait-anchor');
      if (!portraitEl || !el) return;
      const pRect = portraitEl.getBoundingClientRect();
      const px = pRect.left + pRect.width / 2;
      const py = pRect.top + pRect.height / 2;
      const elW = el.offsetWidth || 130;
      const elH = el.offsetHeight || 42;
      const dist = Math.hypot(p.x + elW / 2 - px, p.y + elH / 2 - py);
      const radius = isTouchOrMobile ? MOBILE_GLOW_RADIUS : DESKTOP_GLOW_RADIUS;
      const near = dist <= radius;
      p.isNear = near;
      el.classList.toggle('is-near', near);
      el.classList.toggle('is-far', !near);
    };

    window.__floatingTechGalaxy = {
      findClosestTwoToPortrait: () => {
        const portraitEl = document.getElementById('home-portrait-anchor');
        if (!portraitEl) return [];
        const pRect = portraitEl.getBoundingClientRect();
        const px = pRect.left + pRect.width / 2;
        const py = pRect.top + pRect.height / 2;

        return particles
          .map((p, idx) => {
            const el = elementsRef.current[idx];
            const elW = el?.offsetWidth || 130;
            const elH = el?.offsetHeight || 42;
            const cx = p.x + elW / 2;
            const cy = p.y + elH / 2;
            return {
              id: p.id,
              name: p.name,
              centerX: cx,
              centerY: cy,
              width: elW,
              height: elH,
              dist: Math.hypot(cx - px, cy - py)
            };
          })
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 2);
      },
      setScriptedPosition: (id, centerX, centerY, activeFetch = true) => {
        const idx = particles.findIndex((item) => item.id === id);
        if (idx === -1) return;
        const p = particles[idx];
        const el = elementsRef.current[idx];
        if (!el) return;
        const elW = el.offsetWidth || 130;
        const elH = el.offsetHeight || 42;
        p.isScriptedDrag = true;
        p.x = centerX - elW / 2;
        p.y = centerY - elH / 2;
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        el.classList.toggle('is-scripted-fetch', activeFetch);
        updateBadgeVisualNearness(p, el);
      },
      releaseScripted: (id, gentleVx = 0.2, gentleVy = -0.15) => {
        const idx = particles.findIndex((item) => item.id === id);
        if (idx === -1) return;
        const p = particles[idx];
        const el = elementsRef.current[idx];
        p.isScriptedDrag = false;
        p.vx = gentleVx;
        p.vy = gentleVy;
        if (el) el.classList.remove('is-scripted-fetch');
      },
      releaseAllScripted: () => {
        particles.forEach((p, idx) => {
          p.isScriptedDrag = false;
          const el = elementsRef.current[idx];
          if (el) el.classList.remove('is-scripted-fetch');
        });
      }
    };

    const cleanups = [];
    if (!isTouchOrMobile) {
      const handlePointerDown = (e, idx) => {
        const p = particles[idx];
        if (!p) return;
        p.isDragging = true;
        p.dragOffsetX = e.clientX - p.x;
        p.dragOffsetY = e.clientY - p.y;
        p.lastDragX = e.clientX;
        p.lastDragY = e.clientY;

        const onPointerMove = (moveEvent) => {
          if (!p.isDragging) return;
          p.x = moveEvent.clientX - p.dragOffsetX;
          p.y = moveEvent.clientY - p.dragOffsetY;

          const deltaX = moveEvent.clientX - p.lastDragX;
          const deltaY = moveEvent.clientY - p.lastDragY;
          p.vx = Math.max(-1.5, Math.min(1.5, deltaX * 0.3 || (Math.random() - 0.5) * 0.5));
          p.vy = Math.max(-1.5, Math.min(1.5, deltaY * 0.3 || (Math.random() - 0.5) * 0.5));

          p.lastDragX = moveEvent.clientX;
          p.lastDragY = moveEvent.clientY;
        };

        const onPointerUp = () => {
          p.isDragging = false;
          if (Math.abs(p.vx) < 0.2) p.vx = (Math.random() > 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.3);
          if (Math.abs(p.vy) < 0.2) p.vy = (Math.random() > 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.3);

          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerUp);
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerUp);
      };

      particles.forEach((_, idx) => {
        const el = elementsRef.current[idx];
        if (!el) return;
        const downHandler = (e) => handlePointerDown(e, idx);
        el.addEventListener('pointerdown', downHandler);
        cleanups.push(() => el.removeEventListener('pointerdown', downHandler));
      });
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      cleanups.forEach((c) => c());
      if (window.__floatingTechGalaxy) {
        delete window.__floatingTechGalaxy;
      }
    };
  }, [visibleItems, isTouchOrMobile]);

  return (
    <div className="global-floating-tech-galaxy" ref={containerRef} aria-hidden="true">
      {visibleItems.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => (elementsRef.current[idx] = el)}
          className="global-floating-badge is-far"
          style={{
            '--badge-color': item.color,
            '--badge-glow': item.glow,
            pointerEvents: isTouchOrMobile ? 'none' : 'auto',
          }}
        >
          <span className="global-badge-icon">{item.icon}</span>
          <span className="global-badge-label">{item.name}</span>
        </div>
      ))}
    </div>
  );
}
