import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Me', href: '#why' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
        background: scrolled ? 'rgba(10,10,31,0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      }}
    >
      <nav className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontFamily: 'Sora, sans-serif' }}>
          <span style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.95rem',
            boxShadow: '0 0 20px rgba(139,92,246,0.5)',
          }}>AN</span>
          <span>Ashwin<span style={{ color: 'var(--accent-bright)' }}>.</span></span>
        </a>

        <div style={{ display: 'flex', gap: 6 }} className="nav-links-desktop">
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link"
              style={{ padding: '8px 14px', borderRadius: 8, fontSize: '0.9rem', color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              {l.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.88rem' }}>
          Let's Talk
        </a>

        <button className="nav-burger" onClick={() => setOpen(true)} aria-label="Open menu"
          style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem' }}>
          <FiMenu />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '78%', maxWidth: 320,
              background: 'rgba(8,8,24,0.96)', backdropFilter: 'blur(20px)',
              borderLeft: '1px solid var(--border-strong)', padding: '32px 24px', zIndex: 2000,
              display: 'flex', flexDirection: 'column', gap: 12,
            }}
          >
            <button onClick={() => setOpen(false)} aria-label="Close menu"
              style={{ alignSelf: 'flex-end', background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem' }}>
              <FiX />
            </button>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                style={{ padding: '14px', borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border)', fontFamily: 'Sora, sans-serif' }}>
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
