'use client';

import React, { useEffect } from 'react';
import { projectData, PROJECT_HEIGHT, MINIMAP_HEIGHT } from '@/lib/constants';
import Minimap from './components/Minimap';
import ProjectItem from './components/ProjectItem';
import { ProjectElementProvider, useProjectElementsContext } from './context/ProjectElementContext';
import { useParallaxAnimation } from './hooks/useParallaxAnimation';

const PageContent = () => {
  const { updateAllPositions } = useProjectElementsContext();

  useParallaxAnimation({
    onUpdate: updateAllPositions,
  });

  // Handle window resize for responsive heights
  useEffect(() => {
    const handleResize = () => {
      // Window height changes are static in this implementation
      // If using dynamic heights, update PROJECT_HEIGHT and MINIMAP_HEIGHT here
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="cointainer">
      <ul className="project-list">
        {projectData.map((project, index) => (
          <li key={index}>
            <ProjectItem
              index={index}
              image={project.image}
              title={project.title}
            />
          </li>
        ))}
      </ul>

      <Minimap />
    </div>
  );
};

const Page = () => {
  return (
    <ProjectElementProvider projectHeight={PROJECT_HEIGHT} minimapHeight={MINIMAP_HEIGHT}>
      <PageContent />
    </ProjectElementProvider>
  );
};

export default Page;