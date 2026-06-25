"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorState = "default" | "button" | "link" | "text" | "loading" | "hidden";

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  opacity: number;
}

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isClicking, setIsClicking] = useState(false);
  const [trail, setTrail] = useState<TrailParticle[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Ref to avoid effect re-running on every cursorState change
  const cursorStateRef = useRef(cursorState);
  cursorStateRef.current = cursorState;

  const getCursorState = useCallback(
    (target: HTMLElement | null): CursorState => {
      if (!target) return "default";
      const tag = target.tagName;
      const role = target.getAttribute("role");

      if (
        tag === "BUTTON" ||
        role === "button" ||
        target.closest("button") ||
        target.closest('[role="button"]')
      ) {
        return "button";
      }
      if (tag === "A" || target.closest("a")) {
        return "link";
      }
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target.closest("input, textarea, select") ||
        target.getAttribute("contenteditable")
      ) {
        return "text";
      }
      return "default";
    },
    [],
  );

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window || navigator.maxTouchPoints > 0,
      );
    };
    checkTouch();

    let particleId = 0;
    let trailInterval: ReturnType<typeof setInterval>;
    let fadeInterval: ReturnType<typeof setInterval>;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const state = getCursorState(e.target as HTMLElement);
      setCursorState(state);
    };

    const handleMouseLeave = () => setCursorState("hidden");
    const handleMouseEnter = () => setCursorState("default");

    trailInterval = setInterval(() => {
      const x = cursorX.get();
      const y = cursorY.get();
      if (x > 0 && y > 0 && cursorStateRef.current !== "hidden") {
        setTrail((prev) => {
          const next = [
            ...prev,
            { id: particleId++, x, y, opacity: 0.5 },
          ].slice(-6);
          return next;
        });
      }
    }, 80);

    fadeInterval = setInterval(() => {
      setTrail((prev) =>
        prev
          .map((p) => ({ ...p, opacity: p.opacity - 0.1 }))
          .filter((p) => p.opacity > 0),
      );
    }, 80);

    document.body.style.cursor = "none";

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      clearInterval(trailInterval);
      clearInterval(fadeInterval);
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, getCursorState]);

  if (isTouchDevice) return null;

  const ringScale =
    isClicking
      ? 0.8
      : cursorState === "button" || cursorState === "link"
        ? 1.5
        : 1;
  const dotScale = isClicking ? 0.5 : cursorState === "text" ? 0 : 1;

  return (
    <>
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {trail.map((particle) => (
        <motion.div
          key={particle.id}
          className="pointer-events-none fixed z-[9998] h-1.5 w-1.5 rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: particle.opacity,
            background:
              cursorState === "button" || cursorState === "link"
                ? "var(--color-accent)"
                : "var(--color-text-muted)",
          }}
        />
      ))}

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{ x: cursorXSpring, y: cursorYSpring }}
      >
        <motion.div
          className="relative -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border-2"
          animate={{
            scale: ringScale,
            borderColor:
              cursorState === "button" || cursorState === "link"
                ? "var(--color-accent)"
                : "rgba(124, 92, 252, 0.5)",
            backgroundColor:
              cursorState === "button" || cursorState === "link"
                ? "rgba(124, 92, 252, 0.08)"
                : "rgba(0, 0, 0, 0)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {cursorState === "link" && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="text-[8px] font-bold text-accent"
            >
              ✦
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.div
          className="relative -ml-1 -mt-1 rounded-full"
          animate={{
            scale: dotScale,
            width: cursorState === "text" ? 2 : 8,
            height: cursorState === "text" ? 16 : 8,
            borderRadius: cursorState === "text" ? 2 : 9999,
            backgroundColor:
              cursorState === "button" || cursorState === "link"
                ? "var(--color-accent)"
                : "rgba(124, 92, 252, 0.8)",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
        />
      </motion.div>
    </>
  );
}
