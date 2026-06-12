import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Compass, Terminal } from 'lucide-react';

export default function Hero() {
  const [time, setTime] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('Hello');

  useEffect(() => {
    // Update local time and greeting
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setTime(now.toLocaleTimeString(undefined, options));

      const hour = now.getHours();
      if (hour < 12) setGreeting('Good morning');
      else if (hour < 18) setGreeting('Good afternoon');
      else setGreeting('Good evening');
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="border-b border-neutral-200 bg-neutral-50/50 p-6 md:p-12 relative overflow-hidden"
    >
      {/* Decorative architectural grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          {/* Subtle mono developer label */}
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="w-4 h-4 text-neutral-500" />
            <span className="font-mono text-xs text-neutral-600 uppercase tracking-widest">
              Digital Architect & Designer
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight leading-none mb-4">
            {greeting}, I'm <span className="text-amber-800">Camilo</span>
          </h1>

          <p className="font-sans text-base md:text-lg text-neutral-600 max-w-xl leading-relaxed font-light">
            I craft high-fidelity digital interfaces focusing on micro-interaction design, typographic clarity, and modular code structures.
          </p>
        </div>

        {/* Tactical Info Badge */}
        <div className="flex flex-col gap-3 font-mono text-xs text-neutral-500 bg-white border border-neutral-200 p-4 rounded-xl shadow-xs self-stretch md:self-auto md:min-w-64">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-amber-700" />
            <span>Kyoto, Japan (GMT+9)</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-amber-700" />
            <span className="tabular-nums font-medium text-neutral-800">{time || '00:00:00'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-amber-700" />
            <span>Open for collaboration</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
