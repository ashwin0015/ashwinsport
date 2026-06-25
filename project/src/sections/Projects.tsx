import { motion } from 'framer-motion';
import { FiArrowUpRight, FiExternalLink, FiCheck } from 'react-icons/fi';

const projects = [
  {
    title: 'Modern School Website',
    desc: 'A responsive, mobile-first school platform with admissions flow, announcements, and parent portal.',
    tags: ['Web', 'Education', 'UI/UX'],
    gradient: 'linear-gradient(135deg, #3b82f6, #1e40af)',
  },
  {
    title: 'AI-Powered School Assistant',
    desc: 'An intelligent assistant answering student and parent queries 24/7 with context-aware responses.',
    tags: ['AI', 'Chatbot', 'Automation'],
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
  },
  {
    title: 'Business Portfolio Website',
    desc: 'A sleek portfolio for a local business with animated sections and lead-capture contact flow.',
    tags: ['Business', 'Portfolio', 'Landing'],
    gradient: 'linear-gradient(135deg, #22d3ee, #0e7490)',
  },
  {
    title: 'Smart Education Platform',
    desc: 'A digital school system with student information, attendance, and performance tracking.',
    tags: ['Platform', 'EdTech', 'Systems'],
    gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
  },
];

const featured = {
  title: 'School Result Management System',
  desc: 'A professional school result management tool that calculates marks, percentage, grades, and generates printable report cards.',
  features: [
    'Student Information',
    'Parent Information',
    'Grade Calculation',
    'Percentage Calculation',
    'PDF Report Card',
    'Print Result',
  ],
  tags: ['Education', 'Result System', 'PDF', 'Print'],
  gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  demo: 'https://result-generator-ten.vercel.app/',
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] as any } }),
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <span className="eyebrow">Featured Projects</span>
          <h2 className="section-title">Work that <span className="gradient-text">speaks</span> for itself.</h2>
          <p className="section-sub" style={{ margin: '16px auto 0' }}>
            A selection of projects showcasing modern design, AI integration, and education technology.
          </p>
        </div>

        {/* Featured project */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass interactive"
          style={{
            borderRadius: 26,
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            marginTop: 56,
            position: 'relative',
          }}
        >
          {/* Visual side */}
          <div style={{
            background: featured.gradient,
            position: 'relative',
            overflow: 'hidden',
            display: 'grid',
            placeItems: 'center',
            minHeight: 320,
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%)' }} />
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              style={{ width: 88, height: 88, borderRadius: 22, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', display: 'grid', placeItems: 'center', color: '#fff', fontSize: '2rem', fontWeight: 700, fontFamily: 'Sora, sans-serif' }}
            >
              SR
            </motion.div>
            <span style={{ position: 'absolute', bottom: 16, left: 18, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
              Featured Project
            </span>
          </div>

          {/* Content side */}
          <div style={{ padding: '36px 36px 32px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.45rem', fontFamily: 'Sora, sans-serif' }}>{featured.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 12, lineHeight: 1.6 }}>{featured.desc}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 18px', marginTop: 20 }}>
              {featured.features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.4 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--text-muted)' }}
                >
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(139,92,246,0.15)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <FiCheck size={11} style={{ color: 'var(--accent-bright)' }} />
                  </span>
                  {f}
                </motion.div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 22 }}>
              {featured.tags.map(t => (
                <span key={t} style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>{t}</span>
              ))}
            </div>

            <motion.a
              href={featured.demo}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-primary"
              style={{ marginTop: 26, padding: '13px 22px', fontSize: '0.9rem', alignSelf: 'flex-start' }}
            >
              View Live Demo <FiExternalLink />
            </motion.a>
          </div>
        </motion.div>

        {/* Other projects grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 24 }}>
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={card}
              whileHover={{ y: -8 }}
              className="glass interactive"
              style={{ borderRadius: 22, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{
                height: 200,
                background: p.gradient,
                position: 'relative',
                overflow: 'hidden',
                display: 'grid',
                placeItems: 'center',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%)',
                }} />
                <motion.div
                  animate={{ scale: [1, 1.08, 1], rotate: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                  style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)' }}
                />
                <span style={{ position: 'absolute', bottom: 14, left: 16, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
                  Case Study
                </span>
              </div>

              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem' }}>{p.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 10, flex: 1 }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>{t}</span>
                  ))}
                </div>
                <a href="#contact" className="btn btn-ghost" style={{ marginTop: 18, padding: '10px 18px', fontSize: '0.85rem', alignSelf: 'flex-start' }}>
                  View Project <FiArrowUpRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects .glass[style*="grid-template-columns: 1.1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
