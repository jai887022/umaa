import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Message } from '../types';
import { INITIAL_MESSAGES } from '../data';
import { Send, Smile, Info, Trash2, Heart } from 'lucide-react';

export default function Guestbook() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [content, setContent] = useState('');
  const [emotion, setEmotion] = useState('✨ Inspiring');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('guestbook_messages');
    if (stored) {
      try {
        setMessages(JSON.parse(stored));
      } catch (e) {
        setMessages(INITIAL_MESSAGES);
      }
    } else {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  const saveMessages = (updated: Message[]) => {
    setMessages(updated);
    localStorage.setItem('guestbook_messages', JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!author.trim()) {
      setError('Your name is required.');
      return;
    }
    if (!content.trim()) {
      setError('Message content cannot be blank.');
      return;
    }
    if (content.length > 280) {
      setError('Keep posts under 280 characters.');
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      author: author.trim(),
      role: role.trim() || 'Visitor',
      content: content.trim(),
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      emotion,
    };

    const updated = [newMessage, ...messages];
    saveMessages(updated);

    // Reset inputs
    setAuthor('');
    setRole('');
    setContent('');
    setEmotion('✨ Inspiring');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleDelete = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    saveMessages(updated);
  };

  const handleReset = () => {
    saveMessages(INITIAL_MESSAGES);
  };

  const emotionPresets = [
    '✨ Inspiring',
    '☕ Warm',
    '⚡ Excited',
    '🎨 Creative',
    '💭 Thoughtful',
    '🐧 Cozy',
  ];

  return (
    <div className="p-6 md:p-12 bg-neutral-50/50">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Guestbook Controls / Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-6">
              <div className="mb-6">
                <span className="font-mono text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest inline-block mb-2">
                  Interactive Features
                </span>
                <h2 className="font-display text-2xl font-bold text-neutral-900 tracking-tight mb-2">
                  Visitor Ledger
                </h2>
                <p className="font-sans text-sm text-neutral-500">
                  Leave a permanent message, project feedback, or a friendly developer tip in this simulated persistent guestbook block.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="bg-white border border-neutral-200 p-6 rounded-xl shadow-xs space-y-4">
                {error && (
                  <div className="bg-rose-50 border border-rose-150 p-3 rounded-lg text-xs text-rose-700 flex items-center gap-2">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="bg-emerald-50 border border-emerald-150 p-3 rounded-lg text-xs text-emerald-700 flex items-center gap-2">
                    <Heart className="w-4 h-4 shrink-0 fill-current" />
                    <span>Entry published successfully!</span>
                  </div>
                )}

                <div>
                  <label htmlFor="guestbook-name" className="block font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="guestbook-name"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Ada Lovelace"
                    className="w-full px-3.5 py-2 text-sm bg-neutral-50 border border-neutral-200 hover:border-neutral-300 focus:border-amber-700 focus:bg-white rounded-lg transition-all outline-hidden text-neutral-800"
                    maxLength={40}
                  />
                </div>

                <div>
                  <label htmlFor="guestbook-role" className="block font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-1.5">
                    Role / Title
                  </label>
                  <input
                    id="guestbook-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Product Designer"
                    className="w-full px-3.5 py-2 text-sm bg-neutral-50 border border-neutral-200 hover:border-neutral-300 focus:border-amber-700 focus:bg-white rounded-lg transition-all outline-hidden text-neutral-800"
                    maxLength={50}
                  />
                </div>

                <div>
                  <label htmlFor="guestbook-mood" className="block font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-1.5">
                    Signal / Vibration
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {emotionPresets.map((preset) => (
                      <button
                        id={`emotion-${preset.replace(/\s+/g, '-').toLowerCase()}`}
                        key={preset}
                        type="button"
                        onClick={() => setEmotion(preset)}
                        className={`px-2.5 py-2 text-left text-xs font-medium rounded-lg border transition-all ${
                          emotion === preset
                            ? 'bg-amber-50 text-amber-900 border-amber-300/80 shadow-2xs font-semibold'
                            : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border-neutral-200/60'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="guestbook-message" className="block font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-1.5">
                    Your Message * <span className="font-sans text-[10px] text-neutral-400">({content.length}/280)</span>
                  </label>
                  <textarea
                    id="guestbook-message"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Drop a note..."
                    rows={3}
                    maxLength={280}
                    className="w-full px-3.5 py-2 text-sm bg-neutral-50 border border-neutral-200 hover:border-neutral-300 focus:border-amber-700 focus:bg-white rounded-lg transition-all outline-hidden resize-none text-neutral-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-900 hover:bg-amber-900 text-white rounded-lg text-sm font-mono font-medium transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Publish Note</span>
                </button>
              </form>
            </div>
          </div>

          {/* Messages Output */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider font-semibold">
                  Published Entries ({messages.length})
                </span>
                <button
                  onClick={handleReset}
                  className="font-mono text-[10px] text-neutral-400 hover:text-amber-800 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  Reset Ledger Data
                </button>
              </div>

              <div className="max-h-[500px] overflow-y-auto pr-1 space-y-4 scrollbar-thin">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, x: 20, height: 0 }}
                      animate={{ opacity: 1, x: 0, height: 'auto' }}
                      exit={{ opacity: 0, scale: 0.9, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-white border border-neutral-200/80 p-5 rounded-lg shadow-2xs relative group mb-1">
                        
                        {/* Delete entry trigger */}
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 text-neutral-300 hover:text-rose-600 transition-opacity duration-200 p-1 cursor-pointer"
                          title="Remove entry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h4 className="font-display font-bold text-sm text-neutral-900">
                              {msg.author}
                            </h4>
                            <p className="font-mono text-[10px] text-neutral-400">
                              {msg.role}
                            </p>
                          </div>
                          
                          {/* Emotion indicator */}
                          <span className="inline-flex items-center shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-neutral-100 text-neutral-600 border border-neutral-200">
                            {msg.emotion}
                          </span>
                        </div>

                        <p className="font-sans text-sm text-neutral-600 leading-relaxed font-light mb-4">
                          {msg.content}
                        </p>

                        <div className="font-mono text-[9px] text-neutral-400">
                          {msg.timestamp}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {messages.length === 0 && (
                  <div className="text-center py-12 border border-dashed border-neutral-200 rounded-lg bg-neutral-50/20">
                    <p className="font-mono text-xs text-neutral-450 italic">The ledger is currently clear. Leave the first note above!</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Tag */}
            <div className="pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left mt-8">
              <p className="font-sans text-xs text-neutral-400">
                Crafted with strict aesthetic layouts using React, Tailwind & Motion.
              </p>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400">
                <Smile className="w-3.5 h-3.5 text-amber-700" />
                <span>Made in Kyoto, Japan</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
