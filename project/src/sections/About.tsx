import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiCpu, FiGrid, FiSmartphone, FiPenTool } from 'react-icons/fi';

const skills = [
  { icon: FiCode, title: 'Website Development' },
  { icon: FiLayout, title: 'Website Management' },
  { icon: FiCpu, title: 'AI Tool Development' },
  { icon: FiGrid, title: 'School Digital Solutions' },
  { icon: FiSmartphone, title: 'Responsive Design' },
  { icon: FiPenTool, title: 'Modern UI/UX' },
];

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] as any } }),
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 64, alignItems: 'center' }} className="about-grid">
          <div>
            <span className="eyebrow">Who I Am</span>
            <h2 className="section-title" style={{ marginTop: 18 }}>
              A creator building the <span className="gradient-text">modern web</span>.
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: 22, fontSize: '1.05rem' }}>
              A passionate website developer and digital creator focused on building modern, responsive, and user-friendly digital experiences. I help schools, businesses, and personal brands establish a strong online presence through professionally designed websites and AI-powered tools.
            </p>

            <div style={{ display: 'flex', gap: 14, marginTop: 30, flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary">Work With Me</a>
              <a href="#projects" className="btn btn-ghost">See Projects</a>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="skills-grid">
            {skills.map((s, i) => (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={fade}
                whileHover={{ y: -6 }}
                className="glass interactive"
                style={{ padding: 24, borderRadius: 18, transition: 'border-color 0.3s' }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.25))',
                  border: '1px solid var(--border)', display: 'grid', placeItems: 'center', color: 'var(--accent-bright)',
                  boxShadow: 'inset 0 0 16px rgba(139,92,246,0.15)',
                }}>
                  <s.icon size={20} />
                </div>
                <div style={{ marginTop: 14, fontWeight: 500, fontFamily: 'Sora, sans-serif', fontSize: '0.95rem' }}>{s.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 480px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
