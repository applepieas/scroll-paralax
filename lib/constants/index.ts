interface Project {
  title: string;
  image: string;
  category: string;
  year: string;
}

const projectData: Project[] = [
  {
    title: "Redroom Gesture 14",
    image: "/img_1.jpg",
    category: "Concept Series",
    year: "2025",
  },
  {
    title: "Shadowwear 6AM",
    image: "/img_2.jpg",
    category: "Photography",
    year: "2024",
  },
  {
    title: "Blur Formation 03",
    image: "/img_3.jpg",
    category: "Kinetic Study",
    year: "2024",
  },
  {
    title: "Sunglass Operator",
    image: "/img_4.jpg",
    category: "Editorial Motion",
    year: "2023",
  },
  {
    title: "Azure Figure 5",
    image: "/img_5.jpg",
    category: "Visual Research",
    year: "2024",
  },
];

const config = {
  SCROLL_SPEED: 0.75,
  LERP_FACTOR: 0.05,
  BUFFER_SIZE: 5,
  MAX_VELOCITY: 150,
  SNAP_DURATION: 500,
};

const state = {
  currentY: 0,
  targetY: 0,
  isDragging: false,
  projects: new Map(),
  minimap: new Map(),
  minimapInfo: new Map(),
  projectHeight: typeof window !== 'undefined' ? window.innerHeight : 800,
  minimapHeight: 250,
  isSnapping: false,
  snapStart: { time: 0, y: 0, target: 0 },
  lastScrollTime: 0,
};

const lerp = (start: number, end: number, factor: number): number => (end - start) * factor + start;

// Export constants for use in components
export const PROJECT_HEIGHT = typeof window !== 'undefined' ? window.innerHeight : 800;
export const MINIMAP_HEIGHT = 250;

export { projectData, config, state, lerp };