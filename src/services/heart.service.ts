import type { Heart } from '@/types';

export const createHeart = (x: number, y: number, isRandom = false): Heart => ({
  id: Date.now() + Math.random(),
  x,
  y,
  isRandom,
});

export const createRandomHeart = (containerWidth: number, containerHeight: number): Heart => {
  const randomX = Math.random() * containerWidth;
  const randomY = Math.random() * containerHeight;
  return createHeart(randomX, randomY, true);
};

export const getContainerDimensions = (
  selector: string
): { width: number; height: number } | null => {
  const containerEl = document.querySelector(selector);
  if (!containerEl) return null;

  const rect = containerEl.getBoundingClientRect();
  return { width: rect.width, height: rect.height };
};
