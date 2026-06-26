"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorState = "default" | "button" | "link" | "text" | "loading" | "hidden";

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isClicking, setIsClicking] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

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
        target.isContentEditable
      ) {
        return "text";
      }
      return "default";
    },
    [],
  );

  // Mount once — set up event listeners and hide the native cursor
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window || navigator.maxTouchPoints > 0,
      );
    };
    checkTouch();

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

    document.body.style.cursor = "none";

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
    // Intentionally run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
