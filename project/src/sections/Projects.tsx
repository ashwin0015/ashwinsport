import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 56 }}>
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
    </section>
  );
}
