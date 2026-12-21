"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface MotionScrollRevealProps {
  children: ReactNode;
  /** Delay before the reveal starts, in milliseconds. */
  delay?: number;
  /** Distance the content rises from, in pixels. */
  y?: number;
  /** Reveal only the first time it enters the viewport. */
  once?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * MotionScrollReveal — a small scroll-reveal wrapper for landing pages.
 * Fades and rises content as it enters the viewport, and respects
 * prefers-reduced-motion. No animation library required.
 *
 * By MotionTemplateHub — https://www.motiontemplatehub.com/
 */
export function MotionScrollReveal({
  children,
  delay = 0,
  y = 28,
  once = true,
  className,
  style,
}: MotionScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 700ms ease ${delay}ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

export default MotionScrollReveal;
