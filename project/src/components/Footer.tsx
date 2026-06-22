import { FiGithub, FiLinkedin, FiInstagram, FiArrowUp } from 'react-icons/fi';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Me', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: FiGithub, href: '#' },
  { icon: FiLinkedin, href: '#' },
  { icon: FiInstagram, href: '#' },
];

export default function Footer() {
  return (
    <footer style={{ position: 'relative', borderTop: '1px solid var(--border)', padding: '64px 0 32px', overflow: 'hidden' }}>
      <div className="glow-orb" style={{ width: 360, height: 360, background: '#3b82f6', bottom: '-50%', left: '40%', opacity: 0.15 }} />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48 }} className="footer-grid">
          <div>
            <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontFamily: 'Sora, sans-serif', fontSize: '1.2rem' }}>
              <span style={{
                width: 38, height: 38, borderRadius: 11,
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                display: 'grid', placeItems: 'center', fontWeight: 700,
                boxShadow: '0 0 20px rgba(139,92,246,0.5)',
              }}>AN</span>
              Ashwin Nirmal
            </a>
            <p style={{ color: 'var(--text-muted)', marginTop: 16, maxWidth: 360 }}>
              Building Modern Digital Experiences with AI. Websites, AI tools, and education technology for schools, businesses, and individuals.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {socials.map((s, i) => (
                <a key={i} href={s.href} className="glass interactive" style={{ width: 40, height: 40, borderRadius: 12, display: 'grid', placeItems: 'center', color: 'var(--text-muted)' }}>
                  <s.icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-faint)', marginBottom: 16 }}>Navigate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {navLinks.map(l => (
                <a key={l.href} href={l.href} style={{ color: 'var(--text-muted)', fontSize: '0.92rem', width: 'fit-content' }}>{l.label}</a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-faint)', marginBottom: 16 }}>Work Together</div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: 16 }}>
              Ready to start a project? Use the contact form and I'll get back to you.
            </p>
            <a href="#contact" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
              Get in Touch
            </a>
          </div>
        </div>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-faint)' }}>
            © {new Date().getFullYear()} Ashwin Nirmal. All rights reserved. Built with AI.
          </p>
          <a href="#hero" className="btn btn-ghost" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
            Back to top <FiArrowUp />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  );
}
