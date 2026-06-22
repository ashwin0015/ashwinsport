import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';

interface Msg { from: 'bot' | 'user'; text: string; }

const QUICK = ['What services do you offer?', 'How much does a website cost?', 'How can I contact Ashwin?', 'Tell me about your projects'];

function answer(q: string): string {
  const t = q.toLowerCase();
  if (t.includes('service') || t.includes('offer') || t.includes('do you')) {
    return 'I offer Website Development, Website Management, AI-Powered Solutions (chatbots, custom AI tools, automation), and Education Technology Solutions like school websites and student information platforms.';
  }
  if (t.includes('price') || t.includes('cost') || t.includes('package') || t.includes('rate') || t.includes('afford')) {
    return 'Packages are tailored to each project scope. I keep things affordable for schools, startups, and small businesses. Fill in the contact form on this page and Ashwin will send you a custom quote.';
  }
  if (t.includes('contact') || t.includes('reach') || t.includes('whatsapp') || t.includes('email')) {
    return 'Use the Contact form on this page to get in touch. Fill in your name, email, phone, and message — Ashwin usually replies within a day.';
  }
  if (t.includes('project') || t.includes('work') || t.includes('portfolio')) {
    return 'Featured projects include a Modern School Website, an AI-Powered School Assistant, a Business Portfolio Website, and a Smart Education Platform. Scroll to the Projects section to see them, or contact me for details.';
  }
  if (t.includes('ai') || t.includes('chatbot') || t.includes('automation')) {
    return 'I build AI chatbots and custom AI tools that answer visitor questions, automate tasks, and integrate with your website\u2014available 24/7 like this assistant.';
  }
  if (t.includes('school') || t.includes('education') || t.includes('student')) {
    return 'For schools I build modern websites, digital school systems, and student information platforms\u2014designed to be easy for staff to manage.';
  }
  if (t.includes('hi') || t.includes('hello') || t.includes('hey')) {
    return 'Hi there! I\u2019m Ashwin\u2019s AI assistant. I can help with services, pricing, projects, and contact details. What would you like to know?';
  }
  return 'Great question! I can help with services, project packages, and pricing. For anything specific, scroll to the Contact section and send Ashwin a message directly.';
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { from: 'bot', text: "Hi! I'm Ashwin's AI assistant. Ask me about services, projects, pricing, or how to get in touch." },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { from: 'user', text }]);
    setInput('');
    setTimeout(() => {
      setMessages(m => [...m, { from: 'bot', text: answer(text) }]);
    }, 600);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Open AI assistant"
        style={{
          position: 'fixed', bottom: 28, right: 28, zIndex: 1500,
          width: 62, height: 62, borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'grid', placeItems: 'center', color: '#fff', fontSize: '1.5rem',
          border: 'none', boxShadow: '0 0 30px rgba(139,92,246,0.6)',
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ opacity: 0 }}><FiX /></motion.span>
          ) : (
            <motion.span key="c" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ opacity: 0 }}><FiMessageSquare /></motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <motion.span
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid #8b5cf6' }}
          />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="glass"
            style={{
              position: 'fixed', bottom: 104, right: 28, zIndex: 1500,
              width: 360, maxWidth: 'calc(100vw - 40px)', height: 480, maxHeight: '70vh',
              borderRadius: 22, display: 'flex', flexDirection: 'column', overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ padding: '18px 20px', background: 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.25))', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--gradient)', display: 'grid', placeItems: 'center', position: 'relative' }}>
                <FiMessageSquare size={18} />
                <span style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', background: 'var(--success)', border: '2px solid var(--bg-1)' }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontFamily: 'Sora, sans-serif', fontSize: '0.95rem' }}>AI Assistant</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Online · replies instantly</div>
              </div>
            </div>

            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '82%',
                    padding: '10px 14px', borderRadius: 14,
                    background: m.from === 'user' ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : 'var(--surface-strong)',
                    border: m.from === 'user' ? 'none' : '1px solid var(--border)',
                    fontSize: '0.88rem', lineHeight: 1.5,
                  }}
                >
                  {m.text}
                </motion.div>
              ))}
            </div>

            {messages.length <= 2 && (
              <div style={{ padding: '0 16px 10px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {QUICK.map(q => (
                  <button key={q} onClick={() => send(q)} className="glass"
                    style={{ fontSize: '0.76rem', padding: '6px 12px', borderRadius: 999, color: 'var(--text-muted)', border: '1px solid var(--border)', background: 'var(--surface)' }}>
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={e => { e.preventDefault(); send(input); }} style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type a message..."
                style={{ flex: 1, padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', fontFamily: 'var(--font-body)' }}
              />
              <button type="submit" aria-label="Send" style={{ width: 44, borderRadius: 12, border: 'none', background: 'var(--gradient)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '1.1rem' }}>
                <FiSend />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
