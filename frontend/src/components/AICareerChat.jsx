import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { MessageSquare, Send, X, Bot, Sparkles } from 'lucide-react';

const AICareerChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'model', parts: [{ text: "Hello! I am your Career Jini Assistant. How can I help you with your career path or transition today?" }] }
  ]);
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatHistory]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-career-chat', handleOpen);
    return () => window.removeEventListener('open-career-chat', handleOpen);
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = { role: 'user', parts: [{ text: message }] };
    setChatHistory([...chatHistory, userMessage]);
    setMessage('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/ai/chat', { 
        message, 
        history: chatHistory.map(msg => ({ role: msg.role, parts: msg.parts }))
      }, {
        headers: { 'x-auth-token': token }
      });

      setChatHistory(prev => [...prev, { role: 'model', parts: [{ text: res.data.response }] }]);
    } catch (error) {
      console.error(error);
      setChatHistory(prev => [...prev, { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting right now." }] }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000 }}>
      {isOpen ? (
        <div className="glass" style={{
          width: '350px', 
          height: '500px', 
          display: 'flex', 
          flexDirection: 'column', 
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          {/* Header */}
          <div style={{ padding: '15px 20px', background: 'rgba(139, 92, 246, 0.5)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Bot size={20} color="white" />
              <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Career Jini Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div ref={chatRef} style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {chatHistory.map((msg, i) => (
              <div key={i} style={{ 
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                padding: '12px 16px',
                borderRadius: '15px',
                fontSize: '0.85rem',
                background: msg.role === 'user' ? '#8B5CF6' : 'rgba(255,255,255,0.1)',
                color: 'white',
                border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.1)'
              }}>
                {msg.parts[0].text}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.1)', padding: '10px 15px', borderRadius: '15px', fontSize: '0.8rem' }}>
                Thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} style={{ padding: '15px', display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.2)' }}>
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything..."
              style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '20px', padding: '10px 15px', color: 'white', outline: 'none' }}
            />
            <button type="submit" style={{ background: '#8B5CF6', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}>
              <Send size={18} />
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          style={{ 
            width: '60px', 
            height: '60px', 
            borderRadius: '50%', 
            background: '#8B5CF6', 
            border: 'none', 
            boxShadow: '0 5px 20px rgba(139, 92, 246, 0.4)', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}
        >
          <MessageSquare size={30} />
        </button>
      )}
    </div>
  );
};

export default AICareerChat;
