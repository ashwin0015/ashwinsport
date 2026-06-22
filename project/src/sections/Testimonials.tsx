import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  { name: 'School Principal', role: 'Future Client — Education', text: 'A placeholder for a future testimonial. Ashwin delivered a modern, easy-to-manage school website that impressed parents and staff alike.' },
  { name: 'Local Business Owner', role: 'Future Client — Business', text: 'A placeholder for a future testimonial. The portfolio site brought in more leads and looked far more professional than our old one.' },
  { name: 'Startup Founder', role: 'Future Client — Startup', text: 'A placeholder for a future testimonial. The AI chatbot handled visitor questions around the clock while we focused on growth.' },
];

const card = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] as any } }),
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-title">What clients <span className="gradient-text">say</span>.</h2>
          <p className="section-sub" style={{ margin: '16px auto 0' }}>
            Real feedback will appear here as projects are completed. These are placeholders for future client testimonials.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 22, marginTop: 56 }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={card}
              className="glass"
              style={{ padding: 30, borderRadius: 22, position: 'relative' }}
            >
              <div style={{ position: 'absolute', top: 22, right: 26, fontSize: '3rem', fontFamily: 'serif', color: 'var(--accent)', opacity: 0.3, lineHeight: 1 }}>"</div>
              <div style={{ display: 'flex', gap: 4, color: 'var(--warning)' }}>
                {Array.from({ length: 5 }).map((_, k) => <FiStar key={k} size={16} fill="currentColor" />)}
              </div>
              <p style={{ marginTop: 18, color: 'var(--text)', fontSize: '0.98rem', lineHeight: 1.7 }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--gradient)', display: 'grid', placeItems: 'center', fontWeight: 600, fontFamily: 'Sora, sans-serif' }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 500, fontFamily: 'Sora, sans-serif', fontSize: '0.95rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
