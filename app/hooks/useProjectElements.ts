'use client';

import { useCallback, useRef } from 'react';
import createParalax from './createParalax';

export interface ProjectElement {
  el: HTMLElement;
  parallax: ReturnType<typeof createParalax>;
}

export interface ElementState {
  main: Map<number, ProjectElement>;
  minimap: Map<number, ProjectElement>;
  minimapInfo: Map<number, { el: HTMLElement }>;
}

/**
 * Custom hook to manage project element state and parallax instances.
 * Replaces vanilla state object with React-managed state.
 */
const useProjectElements = (projectHeight: number, minimapHeight: number) => {
  const stateRef = useRef<ElementState>({
    main: new Map(),
    minimap: new Map(),
    minimapInfo: new Map(),
  });

  const registerMainElement = useCallback(
    (index: number, el: HTMLElement) => {
      if (stateRef.current.main.has(index)) return;

      const parallax = createParalax(el.querySelector('img') as HTMLElement, projectHeight);
      stateRef.current.main.set(index, { el, parallax });
    },
    [projectHeight]
  );

  const registerMinimapImage = useCallback(
    (index: number, el: HTMLElement) => {
      if (stateRef.current.minimap.has(index)) return;

      const parallax = createParalax(el.querySelector('img') as HTMLElement, minimapHeight);
      stateRef.current.minimap.set(index, { el, parallax });
    },
    [minimapHeight]
  );

  const registerMinimapInfo = useCallback((index: number, el: HTMLElement) => {
    if (stateRef.current.minimapInfo.has(index)) return;
    stateRef.current.minimapInfo.set(index, { el });
  }, []);

  const updateParallax = useCallback((scroll: number, index: number) => {
    const mainElement = stateRef.current.main.get(index);
    if (mainElement?.parallax) {
      mainElement.parallax.update(scroll, index);
    }

    const minimapElement = stateRef.current.minimap.get(index);
    if (minimapElement?.parallax) {
      minimapElement.parallax.update(scroll, index);
    }
  }, []);

  const updateAllPositions = useCallback(
    (currentY: number, minimapY: number) => {
      const state = stateRef.current;

      // Update main project elements
      // currentY is negative when scrolling down, so subtract to move items up
      state.main.forEach((item, index) => {
        const y = index * projectHeight - currentY;
        item.el.style.transform = `translateY(${y}px)`;
        item.parallax.update(currentY, index);
      });

      // Update minimap images
      state.minimap.forEach((item, index) => {
        const y = index * minimapHeight - minimapY;
        item.el.style.transform = `translateY(${y}px)`;
        item.parallax.update(minimapY, index);
      });

      // Update minimap info items
      state.minimapInfo.forEach((item, index) => {
        const y = index * minimapHeight - minimapY;
        item.el.style.transform = `translateY(${y}px)`;
      });
    },
    [projectHeight, minimapHeight]
  );

  const getState = useCallback(() => stateRef.current, []);

  return {
    registerMainElement,
    registerMinimapImage,
    registerMinimapInfo,
    updateParallax,
    updateAllPositions,
    getState,
  };
};

export default useProjectElements;
