import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #22d3ee)',
        transformOrigin: '0%',
        scaleX,
        zIndex: 9000,
        boxShadow: '0 0 14px rgba(139,92,246,0.6)',
      }}
    />
  );
}
