"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Rail({ label, children, routine = false }: { label: string; children: ReactNode; routine?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const updateEdges = () => {
      const { scrollLeft, scrollWidth, clientWidth } = element;
      setEdges({
        start: scrollLeft <= 1,
        end: scrollWidth - clientWidth - scrollLeft <= 1,
      });
    };

    updateEdges();
    element.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);

    return () => {
      element.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
      observer.disconnect();
    };
  }, []);

  function scrollOneCard(direction: number) {
    const element = track.current;
    if (!element) return;

    const cards = Array.from(element.children);
    const first = cards[0];
    if (!first) return;
    const origin = first.getBoundingClientRect().left;
    const positions = cards.map((card) => card.getBoundingClientRect().left - origin);
    const current = element.scrollLeft;
    const target = direction < 0
      ? positions.findLast((position) => position < current - 1)
      : positions.find((position) => position > current + 1);

    if (target !== undefined) element.scrollTo({ left: target });
  }

  return (
    <div className={routine ? "rail routine-rail" : "rail"}>
      <div className={routine ? "routine-track" : "rail-track"} ref={track} role="region" aria-label={label} tabIndex={0}>{children}</div>
      {[-1, 1].map((direction) => (
        <button key={direction} type="button" className={`arrow ${direction < 0 ? "prev" : "next"}`}
          disabled={direction < 0 ? edges.start : edges.end}
          aria-label={`${direction < 0 ? "Previous" : "Next"} ${label.toLowerCase()}`}
          onClick={() => scrollOneCard(direction)}>
          <Image src="/assets/icon-chevron-right.svg" width={24} height={24} alt="" />
        </button>
      ))}
    </div>
  );
}
