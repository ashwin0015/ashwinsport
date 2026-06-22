import { motion } from 'framer-motion';
import { FiZap, FiSmartphone, FiClock, FiCpu, FiDollarSign, FiHeadphones } from 'react-icons/fi';

const reasons = [
  { icon: FiZap, title: 'Modern Design Approach', desc: 'Clean, futuristic interfaces that match 2026 standards and your brand identity.' },
  { icon: FiSmartphone, title: 'Mobile-Friendly Solutions', desc: 'Every build is fully responsive and optimized across all screen sizes.' },
  { icon: FiClock, title: 'Fast Project Delivery', desc: 'Streamlined workflows that deliver quality work on a realistic timeline.' },
  { icon: FiCpu, title: 'AI-Enhanced Development', desc: 'Smarter features powered by AI tools, chatbots, and automation.' },
  { icon: FiDollarSign, title: 'Affordable Solutions', desc: 'Premium quality at rates built for schools, startups, and small businesses.' },
  { icon: FiHeadphones, title: 'Long-Term Website Support', desc: 'Ongoing maintenance and updates so your site never goes stale.' },
];

const card = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] as any } }),
};

export default function WhyMe() {
  return (
    <section id="why" className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(34,211,238,0.03), transparent)' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <span className="eyebrow">Why Work With Me?</span>
          <h2 className="section-title">Reasons clients <span className="gradient-text">trust me</span>.</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 56 }}>
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={card}
              whileHover={{ y: -6 }}
              className="glass interactive"
              style={{ padding: 28, borderRadius: 20 }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(34,211,238,0.2))',
                border: '1px solid var(--border)', display: 'grid', placeItems: 'center', color: 'var(--cyan)',
              }}>
                <r.icon />
              </div>
              <h3 style={{ marginTop: 18, fontSize: '1.1rem' }}>{r.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 10, fontSize: '0.92rem' }}>{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
