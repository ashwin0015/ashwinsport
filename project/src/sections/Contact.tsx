import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiSend, FiUser, FiMail, FiPhone, FiMessageSquare } from 'react-icons/fi';

type Form = { name: string; email: string; phone: string; message: string };

export default function Contact() {
  const [form, setForm] = useState<Form>({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const set = (field: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setSending(true);
    setError('');
    try {
      const res = await fetch('https://formspree.io/f/xbdvryav', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setSent(true);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setError('Something went wrong. Please try again in a moment.');
    } finally {
      setSending(false);
    }
  };

  const fields: { key: keyof Form; label: string; placeholder: string; type: string; icon: React.ElementType; required: boolean }[] = [
    { key: 'name',    label: 'Full Name',     placeholder: 'Jane Doe',              type: 'text',  icon: FiUser,         required: true  },
    { key: 'email',   label: 'Email Address', placeholder: 'jane@example.com',       type: 'email', icon: FiMail,         required: true  },
    { key: 'phone',   label: 'Phone Number',  placeholder: '+91 98765 43210',        type: 'tel',   icon: FiPhone,        required: false },
  ];

  return (
    <section id="contact" className="section">
      <div className="glow-orb" style={{ width: 420, height: 420, background: '#8b5cf6', top: '10%', left: '-10%' }} />
      <div className="glow-orb" style={{ width: 300, height: 300, background: '#3b82f6', bottom: '0%', right: '-8%', opacity: 0.3 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 56px' }}>
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let's Build Something <span className="gradient-text">Great</span>.</h2>
          <p className="section-sub" style={{ margin: '16px auto 0' }}>
            Have a project in mind? Fill in the form and I'll get back to you as soon as possible.
          </p>
        </div>

        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="glass"
            style={{ padding: '40px 44px', borderRadius: 26, position: 'relative', overflow: 'hidden' }}
          >
            {/* top gradient line */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #22d3ee)' }} />

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ minHeight: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 18 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 12, -8, 0] }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    style={{ width: 88, height: 88, borderRadius: '50%', background: 'linear-gradient(135deg, var(--success), #16a34a)', display: 'grid', placeItems: 'center', color: '#fff', boxShadow: '0 0 48px rgba(34,197,94,0.5)' }}
                  >
                    <FiCheckCircle size={44} />
                  </motion.div>
                  <motion.h3 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ fontSize: '1.5rem' }}>
                    Message Sent!
                  </motion.h3>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} style={{ color: 'var(--text-muted)', maxWidth: 340 }}>
                    Thank you! Your message has been sent.
                  </motion.p>
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={() => setSent(false)}
                    className="btn btn-ghost"
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={submit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                >
                  {fields.map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: 8 }}>
                        {f.label}{f.required && <span style={{ color: 'var(--accent-bright)', marginLeft: 3 }}>*</span>}
                      </label>
                      <div style={{ position: 'relative' }}>
                        <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none', display: 'grid', placeItems: 'center' }}>
                          <f.icon size={16} />
                        </span>
                        <input
                          type={f.type}
                          value={form[f.key]}
                          onChange={set(f.key)}
                          placeholder={f.placeholder}
                          required={f.required}
                          className="field field-icon"
                        />
                      </div>
                    </div>
                  ))}

                  <div>
                    <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: 8 }}>
                      Message<span style={{ color: 'var(--accent-bright)', marginLeft: 3 }}>*</span>
                    </label>
                    <div style={{ position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 14, top: 15, color: 'var(--text-faint)', pointerEvents: 'none' }}>
                        <FiMessageSquare size={16} />
                      </span>
                      <textarea
                        value={form.message}
                        onChange={set('message')}
                        placeholder="Tell me about your project — what you need, your timeline, and any questions..."
                        rows={5}
                        required
                        className="field field-icon"
                        style={{ resize: 'vertical' }}
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{ color: 'var(--error)', fontSize: '0.85rem', padding: '10px 14px', borderRadius: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}
                    >
                      {error}
                    </motion.div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn btn-primary"
                    style={{ justifyContent: 'center', padding: '16px', fontSize: '1rem', opacity: sending ? 0.75 : 1, marginTop: 4 }}
                  >
                    {sending ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                          style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%' }} />
                        Sending...
                      </>
                    ) : (
                      <>Send Message <FiSend /></>
                    )}
                  </motion.button>

                  <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-faint)', marginTop: -4 }}>
                    * Required fields. I usually respond within 24 hours.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <style>{`
        .field {
          width: 100%;
          padding: 13px 16px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: rgba(255,255,255,0.03);
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-icon { padding-left: 42px; }
        .field::placeholder { color: var(--text-faint); }
        .field:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(139,92,246,0.18);
        }
        @media (max-width: 520px) {
          .glass[style*="padding: 40px 44px"] { padding: 28px 20px !important; }
        }
      `}</style>
    </section>
  );
}
