'use client';

import { useEffect, useRef } from 'react';
import { useProjectElementsContext } from '@/app/context/ProjectElementContext';

interface ProjectItemProps {
  index: number;
  image: string;
  title: string;
}

/**
 * Renders a single project item in the main project list.
 * Automatically registers itself with the parallax tracking system.
 */
const ProjectItem = ({ index, image, title }: ProjectItemProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const { registerMainElement } = useProjectElementsContext();

  useEffect(() => {
    if (elementRef.current) {
      registerMainElement(index, elementRef.current);
    }
  }, [index, registerMainElement]);

  return (
    <div ref={elementRef} className="project">
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export default ProjectItem;
