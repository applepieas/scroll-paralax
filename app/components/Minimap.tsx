'use client';

import React, { useMemo } from 'react';
import { projectData } from '@/lib/constants';
import MinimapItem from './MinimapItem';
import MinimapInfoItem from './MinimapInfoItem';

const Minimap = () => {
  // Pre-calculate padded numbers to avoid recalculation
  const paddedNumbers = useMemo(() => {
    return projectData.map((_, index) => {
      const num = (
        (((Math.abs(index) % projectData.length) + projectData.length) %
          projectData.length) +
        1
      )
        .toString()
        .padStart(2, '0');
      return num;
    });
  }, []);

  return (
    <div className="minimap">
      <div className="minimap-wrapper">
        <div className="minimap-img-preview">
          {projectData.map((project, index) => (
            <MinimapItem
              key={index}
              index={index}
              image={project.image}
              title={project.title}
            />
          ))}
        </div>
        <div className="minimap-info-list">
          {projectData.map((project, index) => (
            <MinimapInfoItem
              key={index}
              index={index}
              number={paddedNumbers[index]}
              title={project.title}
              category={project.category}
              year={project.year}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Minimap;