"use client";

import { useEffect, useRef, useState } from "react";

const TRACK_PADDING_PX = 16;
const MIN_THUMB_HEIGHT_PX = 36;

export function ScrollIndicator() {
  const [metrics, setMetrics] = useState({ height: 0, offset: 0, visible: false });
  const [isScrolling, setIsScrolling] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollHeight = doc.scrollHeight;
      const viewportHeight = window.innerHeight;
      const maxScroll = scrollHeight - viewportHeight;

      if (maxScroll <= 4) {
        setMetrics({ height: 0, offset: 0, visible: false });
        return;
      }

      const trackHeight = Math.max(0, viewportHeight - TRACK_PADDING_PX * 2);
      const thumbHeight = Math.max(
        MIN_THUMB_HEIGHT_PX,
        Math.round((viewportHeight / scrollHeight) * trackHeight)
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const offset = Math.round(progress * (trackHeight - thumbHeight));

      setMetrics({ height: thumbHeight, offset, visible: true });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handleScroll = () => {
      scheduleUpdate();
      setIsScrolling(true);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => setIsScrolling(false), 900);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();
    };
  }, []);

  if (!metrics.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-1 sm:right-1.5 top-4 bottom-4 w-1.5 z-50"
    >
      <div
        className={`w-full rounded-full bg-[#7D746B]/30 backdrop-blur-md transition-opacity duration-300 ${
          isScrolling ? "opacity-100" : "opacity-55"
        }`}
        style={{
          height: `${metrics.height}px`,
          transform: `translate3d(0, ${metrics.offset}px, 0)`,
        }}
      />
    </div>
  );
}
