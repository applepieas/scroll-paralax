'use client';

import { useEffect, useRef } from 'react';
import { config } from '@/lib/constants';

interface ScrollState {
  targetY: number;
  isDragging: boolean;
  lastScrollTime: number;
  dragStart: {
    y: number;
    scrollY: number;
  };
}

export const useScrollManager = () => {
  const stateRef = useRef<ScrollState>({
    targetY: 0,
    isDragging: false,
    lastScrollTime: 0,
    dragStart: { y: 0, scrollY: 0 },
  });

  useEffect(() => {
    // Initialize lastScrollTime on first effect run
    if (stateRef.current.lastScrollTime === 0) {
      stateRef.current.lastScrollTime = Date.now();
    }
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const state = stateRef.current;
      state.lastScrollTime = Date.now();

      const delta = Math.max(
        Math.min(e.deltaY * config.SCROLL_SPEED, config.MAX_VELOCITY),
        -config.MAX_VELOCITY
      );
      state.targetY += delta;
    };

    const handleTouchStart = (e: TouchEvent) => {
      const state = stateRef.current;
      state.isDragging = true;
      state.dragStart = { y: e.touches[0].clientY, scrollY: state.targetY };
      state.lastScrollTime = Date.now();
    };

    const handleTouchMove = (e: TouchEvent) => {
      const state = stateRef.current;
      if (!state.isDragging) return;

      state.targetY =
        state.dragStart.scrollY +
        (e.touches[0].clientY - state.dragStart.y) * 1.5;
      state.lastScrollTime = Date.now();
    };

    const handleTouchEnd = () => {
      stateRef.current.isDragging = false;
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return stateRef;
};
