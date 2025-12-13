'use client';

import { useEffect, useRef } from 'react';
import { useProjectElementsContext } from '@/app/context/ProjectElementContext';

interface MinimapItemProps {
  index: number;
  image: string;
  title: string;
}

/**
 * Renders a single image item in the minimap preview section.
 * Automatically registers itself with the parallax tracking system.
 */
const MinimapItem = ({ index, image, title }: MinimapItemProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const { registerMinimapImage } = useProjectElementsContext();

  useEffect(() => {
    if (elementRef.current) {
      registerMinimapImage(index, elementRef.current);
    }
  }, [index, registerMinimapImage]);

  return (
    <div ref={elementRef} className="minimap-img-item">
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export default MinimapItem;
