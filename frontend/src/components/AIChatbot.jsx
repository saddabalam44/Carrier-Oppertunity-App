import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    MessageSquare, Send, X, Bot, Sparkles, 
    MoreHorizontal, Paperclip, Mic, ArrowUp 
} from 'lucide-react';
import axios from 'axios';

const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { role: 'model', parts: [{ text: "Initialization complete. I am your Career Intelligence Assistant. How can I optimize your path today?" }] }
    ]);
    const [loading, setLoading] = useState(false);
    const chatRef = useRef(null);

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [chatHistory]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        const userMessage = { role: 'user', parts: [{ text: message }] };
        setChatHistory(prev => [...prev, userMessage]);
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
            setChatHistory(prev => [...prev, { role: 'model', parts: [{ text: "Neural link interrupted. Please verify your connection." }] }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-10 right-10 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 40 }}
                        className="glass-card w-[400px] h-[600px] mb-6 flex flex-col shadow-[0_40px_80px_rgba(0,0,0,0.6)] border-white/10"
                    >
                        {/* Elegant Header */}
                        <div className="p-6 flex items-center justify-between border-b border-white/5 bg-white/[0.02]">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                                        <Bot className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-secondary rounded-full border-2 border-[#0f1117] animate-pulse" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm tracking-tight">Career Jini AI</h3>
                                    <p className="text-[10px] text-white/30 uppercase tracking-[0.1em] font-semibold">Quantum Intelligence v2.0</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                            {chatHistory.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`group relative max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed transition-all duration-300 ${
                                        msg.role === 'user' 
                                        ? 'bg-primary text-white rounded-tr-none shadow-[0_10px_20px_rgba(139,92,246,0.2)]' 
                                        : 'glass border border-white/5 rounded-tl-none hover:bg-white/[0.03]'
                                    }`}>
                                        {msg.parts[0].text}
                                        {msg.role === 'model' && (
                                            <div className="absolute -bottom-6 left-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                                <button className="text-[10px] text-white/20 hover:text-white transition-colors uppercase font-bold tracking-widest">Copy</button>
                                                <button className="text-[10px] text-white/20 hover:text-white transition-colors uppercase font-bold tracking-widest">Regenerate</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="glass p-4 rounded-2xl flex gap-1.5 items-center">
                                        <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                                        <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce [animation-delay:0.2s]" />
                                        <div className="w-1.5 h-1.5 bg-highlight rounded-full animate-bounce [animation-delay:0.4s]" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Premium Input Bar */}
                        <div className="p-6">
                            <form 
                                onSubmit={handleSend}
                                className="glass bg-white/[0.03] rounded-[24px] p-2 flex items-center gap-2 border border-white/10 group focus-within:border-primary/50 transition-all duration-500"
                            >
                                <button type="button" className="p-3 text-white/20 hover:text-white/60 transition-colors">
                                    <Paperclip size={20} />
                                </button>
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Execute neural query..."
                                    className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/20 px-2"
                                />
                                <button 
                                    type="submit"
                                    className={`p-3 rounded-2xl transition-all duration-500 ${
                                        message.trim() ? 'bg-primary text-white shadow-lg' : 'bg-white/5 text-white/20'
                                    }`}
                                >
                                    <ArrowUp size={20} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${
                    isOpen ? 'bg-highlight rotate-90' : 'bg-primary'
                }`}
            >
                {isOpen ? <X className="text-white" size={28} /> : <MessageSquare className="text-white" size={28} />}
                
                {!isOpen && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-secondary rounded-full border-4 border-[#02040a] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                    </div>
                )}
            </motion.button>
        </div>
    );
};

export default AIChatbot;
