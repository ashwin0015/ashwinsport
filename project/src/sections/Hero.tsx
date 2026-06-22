import { motion } from 'framer-motion';
import { FiArrowRight, FiMail } from 'react-icons/fi';

const profileImg = '/profile.jpeg';
const profileFallback = '/profile-placeholder.svg';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as any } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}
    >
      {/* Background orbs */}
      <div className="glow-orb" style={{ width: 500, height: 500, background: '#3b82f6', top: '-10%', left: '-8%' }} />
      <div className="glow-orb" style={{ width: 420, height: 420, background: '#8b5cf6', bottom: '-12%', right: '30%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 80 }}>
        <div className="hero-inner">
          {/* ── Left: text content ── */}
          <motion.div
            className="hero-content"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={item} className="eyebrow">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }} />
              Available for new projects
            </motion.div>

            <motion.h1 variants={item} style={{ fontSize: 'clamp(2.6rem, 6vw, 4.8rem)', marginTop: 24, lineHeight: 1.05 }}>
              Hi, I'm{' '}
              <span className="gradient-text">Ashwin Nirmal</span>
            </motion.h1>

            <motion.p variants={item} style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', color: 'var(--text-muted)', marginTop: 22, maxWidth: 560 }}>
              I create modern websites, AI-powered solutions, and digital experiences that help schools, businesses, and individuals grow online.
            </motion.p>

            <motion.div variants={item} style={{ display: 'flex', gap: 16, marginTop: 34, flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                View My Work <FiArrowRight />
              </a>
              <a href="#contact" className="btn btn-ghost">
                <FiMail /> Contact Me
              </a>
            </motion.div>

            <motion.div variants={item} style={{ display: 'flex', gap: 32, marginTop: 52, flexWrap: 'wrap' }}>
              {[
                { n: '2026', l: 'Modern Standards' },
                { n: 'AI', l: 'Powered Solutions' },
                { n: '24/7', l: 'Support Mindset' },
              ].map(s => (
                <div key={s.l}>
                  <div style={{ fontSize: '1.7rem', fontWeight: 700, fontFamily: 'Sora, sans-serif' }} className="gradient-text">{s.n}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: profile photo ── */}
          <motion.div
            className="hero-photo-wrap"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {/* Outer ring – slow spin */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: -3,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #22d3ee, #3b82f6)',
                zIndex: 0,
                opacity: 0.85,
              }}
            />
            {/* Second ring – counter-spin */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: 5,
                borderRadius: '50%',
                border: '1px dashed rgba(139,92,246,0.45)',
                zIndex: 0,
              }}
            />

            {/* Glow behind photo */}
            <div style={{
              position: 'absolute',
              inset: -30,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(59,130,246,0.3) 45%, transparent 70%)',
              filter: 'blur(24px)',
              zIndex: 0,
            }} />

            {/* Photo container */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '3px solid rgba(255,255,255,0.12)',
                boxShadow: '0 0 60px rgba(139,92,246,0.5), 0 0 120px rgba(59,130,246,0.25), inset 0 0 30px rgba(139,92,246,0.1)',
                background: 'linear-gradient(180deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))',
              }}
            >
              <img
                src={profileImg}
                alt="Ashwin Nirmal"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = profileFallback; }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                }}
              />
              {/* Subtle glass overlay at bottom */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '30%',
                background: 'linear-gradient(to top, rgba(5,5,16,0.55), transparent)',
              }} />
            </motion.div>

            {/* Floating badge – top-left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              style={{
                position: 'absolute',
                top: '8%',
                left: '-18%',
                zIndex: 2,
                padding: '10px 14px',
                borderRadius: 14,
                background: 'rgba(10,10,31,0.7)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(59,130,246,0.4)',
                boxShadow: '0 0 20px rgba(59,130,246,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success)' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text)' }}>Available Now</span>
            </motion.div>

            {/* Floating badge – bottom-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 }}
              style={{
                position: 'absolute',
                bottom: '10%',
                right: '-14%',
                zIndex: 2,
                padding: '10px 14px',
                borderRadius: 14,
                background: 'rgba(10,10,31,0.7)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(139,92,246,0.4)',
                boxShadow: '0 0 20px rgba(139,92,246,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>⚡</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text)' }}>AI-Powered Dev</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{
          position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        }}
      >
        <span style={{ fontSize: '0.72rem', letterSpacing: '0.25em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Scroll</span>
        <span style={{ width: 26, height: 42, border: '1.5px solid var(--border-strong)', borderRadius: 14, display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            style={{ width: 4, height: 8, borderRadius: 4, background: 'var(--accent-bright)' }}
          />
        </span>
      </motion.a>

      <style>{`
        .hero-inner {
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 64px;
          align-items: center;
          width: 100%;
        }
        .hero-photo-wrap {
          position: relative;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          flex-shrink: 0;
          justify-self: center;
        }
        @media (max-width: 1024px) {
          .hero-inner {
            grid-template-columns: 1fr 340px;
            gap: 48px;
          }
          .hero-photo-wrap {
            width: 310px;
            height: 310px;
          }
        }
        @media (max-width: 768px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 48px;
            text-align: center;
          }
          .hero-content { order: 2; }
          .hero-photo-wrap {
            order: 1;
            width: 260px;
            height: 260px;
            justify-self: center;
          }
          .hero-content .eyebrow,
          .hero-content > div:last-child {
            justify-content: center;
          }
          .hero-content > div:last-child {
            display: flex;
            justify-content: center;
          }
        }
        @media (max-width: 480px) {
          .hero-photo-wrap {
            width: 220px;
            height: 220px;
          }
        }
      `}</style>
    </section>
  );
}
