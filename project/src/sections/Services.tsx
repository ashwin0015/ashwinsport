import { motion } from 'framer-motion';
import { FiMonitor, FiSettings, FiCpu, FiBookOpen } from 'react-icons/fi';

const services = [
  {
    icon: FiMonitor,
    title: 'Website Development',
    points: ['Modern business websites', 'School websites', 'Portfolio websites', 'Landing pages'],
  },
  {
    icon: FiSettings,
    title: 'Website Management',
    points: ['Website updates', 'Content management', 'Technical maintenance'],
  },
  {
    icon: FiCpu,
    title: 'AI-Powered Solutions',
    points: ['AI chatbots', 'Custom AI tools', 'Automation solutions'],
  },
  {
    icon: FiBookOpen,
    title: 'Education Technology Solutions',
    points: ['School websites', 'Digital school systems', 'Student information platforms'],
  },
];

const card = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] as any } }),
};

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(139,92,246,0.04), transparent)' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <span className="eyebrow">What I Offer</span>
          <h2 className="section-title">Services built for <span className="gradient-text">growth</span>.</h2>
          <p className="section-sub" style={{ margin: '16px auto 0' }}>
            From first impressions to long-term digital systems, every service is crafted to move your presence forward.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22, marginTop: 56 }}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={card}
              whileHover={{ y: -8 }}
              className="glass interactive"
              style={{ padding: 32, borderRadius: 22, position: 'relative', overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', inset: 0, opacity: 0,
                background: 'radial-gradient(120% 80% at 50% 0%, rgba(139,92,246,0.18), transparent 70%)',
                transition: 'opacity 0.4s',
              }} className="svc-glow" />
              <div style={{
                width: 54, height: 54, borderRadius: 16,
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                display: 'grid', placeItems: 'center', color: '#fff', fontSize: '1.4rem',
                boxShadow: '0 0 22px rgba(139,92,246,0.45)',
              }}>
                <s.icon />
              </div>
              <h3 style={{ marginTop: 20, fontSize: '1.25rem' }}>{s.title}</h3>
              <ul style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {s.points.map(p => (
                  <li key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-bright)' }} />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`.glass:hover .svc-glow { opacity: 1 !important; }`}</style>
    </section>
  );
}
