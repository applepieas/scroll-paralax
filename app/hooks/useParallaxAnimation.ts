'use client';

import { useEffect } from 'react';
import { useScrollManager } from './useScrollManager';
import { useSnapToProject } from './useSnapToProject';
import { useAnimationLoop } from './useAnimationLoop';
import { PROJECT_HEIGHT, MINIMAP_HEIGHT } from '@/lib/constants';

interface UseParallaxAnimationProps {
  onUpdate: (currentY: number, minimapY: number) => void;
}

/**
 * Combined hook that orchestrates scroll, snap, and animation functionality.
 * Use this as a convenience hook to wire all parallax features together.
 */
export const useParallaxAnimation = ({
  onUpdate,
}: UseParallaxAnimationProps) => {
  const scrollStateRef = useScrollManager();
  const snapFunctions = useSnapToProject(scrollStateRef, PROJECT_HEIGHT);

  const handleUpdate = (currentY: number) => {
    const minimapY = (currentY * MINIMAP_HEIGHT) / PROJECT_HEIGHT;
    onUpdate(currentY, minimapY);
  };

  useAnimationLoop({
    scrollStateRef,
    snapFunctions,
    onUpdate: handleUpdate,
    projectHeight: PROJECT_HEIGHT,
  });

  return {
    scrollStateRef,
    snapFunctions,
  };
};
