import { lerp } from "@/lib/constants";

const createParalax = (img: HTMLElement, height: number) => {
  let current = 0;
  return {
    update: (scroll: number, index: number) => {
      const target = (scroll - index * height) * 0.2;
      current = lerp(current, target, 0.1);
      if (Math.abs(current - target) > 0.1) {
        img.style.transform = `translate3d(0, ${current}px, 0) scale(1.5)`;
      }
    }
  };
};

export default createParalax;