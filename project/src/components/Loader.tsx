import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#050510',
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <motion.div
        style={{
          width: 70,
          height: 70,
          borderRadius: '50%',
          border: '3px solid rgba(255,255,255,0.08)',
          borderTopColor: '#3b82f6',
          borderRightColor: '#8b5cf6',
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ marginTop: 24, fontFamily: 'Sora, sans-serif', fontWeight: 600, letterSpacing: '0.2em', fontSize: '0.85rem', color: '#9aa0c0' }}
      >
        ASHWIN NIRMAL
      </motion.div>
    </motion.div>
  );
}
