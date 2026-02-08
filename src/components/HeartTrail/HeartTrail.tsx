import { AnimatePresence, motion } from 'framer-motion';

import type { Heart } from '@/types';

interface HeartTrailProps {
  hearts: Heart[];
}

export const HeartTrail: React.FC<HeartTrailProps> = ({ hearts }) => {
  return (
    <AnimatePresence>
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="heart"
          initial={{ opacity: 1, y: 0, scale: 1 }}
          animate={{ opacity: 0, y: -40, scale: 1.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: heart.isRandom ? 2 : 1 }}
          style={{
            left: heart.x,
            top: heart.y,
            position: heart.isRandom ? 'absolute' : 'fixed',
          }}
        >
          ❤️
        </motion.span>
      ))}
    </AnimatePresence>
  );
};
