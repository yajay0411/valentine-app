import { useCallback, useEffect, useRef, useState } from 'react';

import type { Heart } from '@/types';
import { createHeart, createRandomHeart, getContainerDimensions } from '@/services';
import { HEART_DELAY_MS, HEART_LIFETIME_MS, RANDOM_HEART_INTERVAL_MS } from '@/constants';

interface UseHeartsOptions {
  containerSelector?: string;
  enableRandomHearts?: boolean;
}

export const useHearts = (options: UseHeartsOptions = {}) => {
  const { containerSelector = '.valentine-container', enableRandomHearts = true } = options;

  const [hearts, setHearts] = useState<Heart[]>([]);
  const lastHeartTime = useRef(0);

  const addHeart = useCallback((heart: Heart) => {
    setHearts((prev) => [...prev, heart]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== heart.id));
    }, HEART_LIFETIME_MS);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const now = Date.now();
      if (now - lastHeartTime.current < HEART_DELAY_MS) return;
      lastHeartTime.current = now;

      const heart = createHeart(e.clientX, e.clientY);
      addHeart(heart);
    },
    [addHeart]
  );

  // Auto-generate random hearts
  useEffect(() => {
    if (!enableRandomHearts) return;

    const interval = setInterval(() => {
      const dimensions = getContainerDimensions(containerSelector);
      if (!dimensions) return;

      const heart = createRandomHeart(dimensions.width, dimensions.height);
      addHeart(heart);
    }, RANDOM_HEART_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [containerSelector, enableRandomHearts, addHeart]);

  return { hearts, handleMouseMove };
};
