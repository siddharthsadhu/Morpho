"use client";

import { useRef, useCallback } from "react";

type SwipeCallbacks = {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
};

type SwipeHandlers = {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
};

const SWIPE_THRESHOLD = 50;
const VELOCITY_THRESHOLD = 300;

export function useSwipe(callbacks: SwipeCallbacks): SwipeHandlers {
  const touchStart = useRef({ x: 0, y: 0, time: 0 });
  const touchEnd = useRef({ x: 0, y: 0, time: 0 });

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchEnd.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
  }, []);

  const onTouchEnd = useCallback(() => {
    const { x: startX, y: startY, time: startTime } = touchStart.current;
    const { x: endX, y: endY, time: endTime } = touchEnd.current;

    const dx = endX - startX;
    const dy = endY - startY;
    const dt = endTime - startTime;

    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);
    const velocity = Math.sqrt(dx * dx + dy * dy) / (dt || 1);

    if (velocity < VELOCITY_THRESHOLD && absDx < SWIPE_THRESHOLD && absDy < SWIPE_THRESHOLD) {
      return;
    }

    if (absDx > absDy && absDx > SWIPE_THRESHOLD) {
      if (dx > 0) callbacks.onSwipeRight?.();
      else callbacks.onSwipeLeft?.();
    } else if (absDy > absDx && absDy > SWIPE_THRESHOLD) {
      if (dy > 0) callbacks.onSwipeDown?.();
      else callbacks.onSwipeUp?.();
    }
  }, [callbacks]);

  return { onTouchStart, onTouchMove, onTouchEnd };
}
