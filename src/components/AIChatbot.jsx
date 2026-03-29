import React, { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import GlassCard from './GlassCard';
import { TRANSLATIONS } from '../data/constants';
import { CHATBOT_DATA } from '../data/chatbotData';

const AIChatbot = ({ lang }) => {
  const [msg, setMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chat, setChat] = useState([
    { type: 'bot', text: 'Hello! I am your Aqua Assistant. How can I help you today? (shrimp not eating, fish dying, ph high, etc.)' },
  ]);
  const chatRef = useRef(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chat, isTyping]);

  const getAIResponse = (input) => {
    const text = input.toLowerCase().trim();
    
    // Search in CHATBOT_DATA
    for (const item of CHATBOT_DATA) {
      if (item.question.some(q => text.includes(q.toLowerCase()))) {
        return item.answer;
      }
    }

    // Default responses
    if (text.includes('hi') || text.includes('hello')) return "Hello! How is your farming going today? Need any help with pond maintenance?";
    return "I'm not sure about that. Please ask about shrimp/fish health, water quality, or prices. Or call our help number: 1800-425-1660";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!msg.trim() || isTyping) return;

    const userMsg = { type: 'user', text: msg };
    setChat(prev => [...prev, userMsg]);
    setMsg('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const response = getAIResponse(msg);
      setChat(prev => [...prev, { type: 'bot', text: response }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="animate-fade-in" style={{ height: 'calc(100vh - 8rem)', display: 'flex', flexDirection: 'column' }}>
      <div className="flex-between mb-1">
        <h1 className="title">{t.ai}</h1>
        <div className="btn btn-outline" style={{ color: '#22c55e', textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', marginRight: '8px', boxShadow: '0 0 10px #22c55e' }}></div>
          Active AI Support
        </div>
      </div>

      <GlassCard style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        <div ref={chatRef} style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {chat.map((c, i) => (
            <div key={i} className={`animate-fade-in`} style={{
              alignSelf: c.type === 'bot' ? 'flex-start' : 'flex-end',
              background: c.type === 'bot' ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
              color: c.type === 'bot' ? 'var(--text-main)' : 'white',
              padding: '1rem 1.5rem',
              borderRadius: c.type === 'bot' ? '4px 24px 24px 24px' : '24px 24px 4px 24px',
              maxWidth: '70%',
              boxShadow: c.type === 'bot' ? 'none' : '0 4px 15px rgba(14, 165, 233, 0.3)',
              lineHeight: '1.6'
            }}>
              {c.text}
            </div>
          ))}
          {isTyping && (
            <div style={{
              alignSelf: 'flex-start',
              background: 'rgba(255,255,255,0.05)',
              padding: '0.75rem 1.25rem',
              borderRadius: '4px 24px 24px 24px',
              display: 'flex',
              gap: '4px'
            }}>
               <span className="typing-dot"></span>
               <span className="typing-dot"></span>
               <span className="typing-dot"></span>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '1rem', background: 'rgba(255,255,255,0.02)' }}>
          <input
            type="text"
            className="btn btn-outline"
            style={{ flex: 1, textAlign: 'left', padding: '1.25rem', fontSize: '1rem', background: 'rgba(15, 23, 42, 0.4)' }}
            placeholder="Write your question here..."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" style={{ width: '60px', borderRadius: '15px' }}>
            <Send size={24} />
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default AIChatbot;
