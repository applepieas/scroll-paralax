'use client';

import { useEffect, useRef } from 'react';
import { useProjectElementsContext } from '@/app/context/ProjectElementContext';

interface MinimapInfoItemProps {
  index: number;
  number: string;
  title: string;
  category: string;
  year: string;
}

/**
 * Renders a single info item in the minimap metadata section.
 * Displays project number, title, category, and year.
 */
const MinimapInfoItem = ({
  index,
  number,
  title,
  category,
  year,
}: MinimapInfoItemProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const { registerMinimapInfo } = useProjectElementsContext();

  useEffect(() => {
    if (elementRef.current) {
      registerMinimapInfo(index, elementRef.current);
    }
  }, [index, registerMinimapInfo]);

  return (
    <div ref={elementRef} className="minimap-item-info">
      <div className="minimap-item-info-row">
        <p>{number}</p>
        <p>{title}</p>
      </div>
      <div className="minimap-item-info-row">
        <p>{category}</p>
        <p>{year}</p>
      </div>
    </div>
  );
};

export default MinimapInfoItem;
