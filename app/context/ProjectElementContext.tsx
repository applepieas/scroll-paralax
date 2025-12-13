'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import useProjectElementsHook from '@/app/hooks/useProjectElements';
import { ElementState } from '@/app/hooks/useProjectElements';

interface ProjectElementContextType {
  registerMainElement: (index: number, el: HTMLElement) => void;
  registerMinimapImage: (index: number, el: HTMLElement) => void;
  registerMinimapInfo: (index: number, el: HTMLElement) => void;
  updateParallax: (scroll: number, index: number) => void;
  updateAllPositions: (currentY: number, minimapY: number) => void;
  getState: () => ElementState;
}

const ProjectElementContext = createContext<ProjectElementContextType | undefined>(undefined);

interface ProjectElementProviderProps {
  children: ReactNode;
  projectHeight: number;
  minimapHeight: number;
}

/**
 * Provider component for project element state management.
 * Wraps components that need access to element registration and parallax updates.
 */
export const ProjectElementProvider = ({
  children,
  projectHeight,
  minimapHeight,
}: ProjectElementProviderProps) => {
  const {
    registerMainElement,
    registerMinimapImage,
    registerMinimapInfo,
    updateParallax,
    updateAllPositions,
    getState,
  } = useProjectElementsHook(projectHeight, minimapHeight);

  return (
    <ProjectElementContext.Provider
      value={{
        registerMainElement,
        registerMinimapImage,
        registerMinimapInfo,
        updateParallax,
        updateAllPositions,
        getState,
      }}
    >
      {children}
    </ProjectElementContext.Provider>
  );
};

/**
 * Hook to access project element context.
 * Must be used within a ProjectElementProvider.
 */
export const useProjectElementsContext = () => {
  const context = useContext(ProjectElementContext);
  if (!context) {
    throw new Error(
      'useProjectElementsContext must be used within a ProjectElementProvider'
    );
  }
  return context;
};
