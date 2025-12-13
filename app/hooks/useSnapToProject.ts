'use client';

import { useRef } from 'react';
import { config } from '@/lib/constants';

interface SnapState {
  isSnapping: boolean;
  snapStart: {
    time: number;
    y: number;
    target: number;
  };
}

interface SnapFunctions {
  snapToProject: () => void;
  updateSnap: () => void;
  isSnapping: boolean;
}

export const useSnapToProject = (
  scrollStateRef: React.MutableRefObject<{
    targetY: number;
    isDragging: boolean;
    lastScrollTime: number;
    dragStart: { y: number; scrollY: number };
  }>,
  projectHeight: number
): SnapFunctions => {
  const snapStateRef = useRef<SnapState>({
    isSnapping: false,
    snapStart: { time: 0, y: 0, target: 0 },
  });

  const snapToProject = () => {
    const snapState = snapStateRef.current;
    const scrollState = scrollStateRef.current;

    snapState.isSnapping = true;
    snapState.snapStart.time = Date.now();
    snapState.snapStart.y = scrollState.targetY;
    snapState.snapStart.target =
      -Math.round(-scrollState.targetY / projectHeight) * projectHeight;
  };

  const updateSnap = () => {
    const snapState = snapStateRef.current;
    const scrollState = scrollStateRef.current;

    const progress = Math.min(
      (Date.now() - snapState.snapStart.time) / config.SNAP_DURATION,
      1
    );

    // Cubic easing: ease-out-cubic
    const eased = 1 - Math.pow(1 - progress, 3);

    scrollState.targetY =
      snapState.snapStart.y +
      (snapState.snapStart.target - snapState.snapStart.y) * eased;

    if (progress >= 1) {
      snapState.isSnapping = false;
    }
  };

  return {
    snapToProject,
    updateSnap,
    get isSnapping() {
      return snapStateRef.current.isSnapping;
    },
  };
};
