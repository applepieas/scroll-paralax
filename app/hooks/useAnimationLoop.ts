'use client';

import { useEffect, useRef } from 'react';
import { config } from '@/lib/constants';

interface AnimationLoopParams {
  scrollStateRef: React.MutableRefObject<{
    targetY: number;
    isDragging: boolean;
    lastScrollTime: number;
    dragStart: { y: number; scrollY: number };
  }>;
  snapFunctions: {
    snapToProject: () => void;
    updateSnap: () => void;
    isSnapping: boolean;
  };
  onUpdate: (currentY: number) => void;
  projectHeight: number;
}

export const useAnimationLoop = ({
  scrollStateRef,
  snapFunctions,
  onUpdate,
  projectHeight,
}: AnimationLoopParams) => {
  const currentYRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = () => {
      const now = Date.now();
      const scrollState = scrollStateRef.current;

      // Auto-snap when idle and not dragging or snapping
      if (
        !snapFunctions.isSnapping &&
        !scrollState.isDragging &&
        now - scrollState.lastScrollTime > 100
      ) {
        const snapPoint =
          -Math.round(-scrollState.targetY / projectHeight) * projectHeight;

        if (Math.abs(scrollState.targetY - snapPoint) > 1) {
          snapFunctions.snapToProject();
        }
      }

      // Update snap animation
      if (snapFunctions.isSnapping) {
        snapFunctions.updateSnap();
      }

      // Lerp current position towards target (unless dragging)
      if (!scrollState.isDragging) {
        currentYRef.current +=
          (scrollState.targetY - currentYRef.current) * config.LERP_FACTOR;
      }

      // Notify parent to update element positions
      onUpdate(currentYRef.current);

      // Continue animation loop
      rafIdRef.current = requestAnimationFrame(animate);
    };

    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [scrollStateRef, snapFunctions, onUpdate, projectHeight]);
};
