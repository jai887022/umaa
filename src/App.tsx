/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import Guestbook from './components/Guestbook';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFB] text-neutral-900 selection:bg-amber-100 selection:text-amber-900">
      
      {/* Outer Border Frame (for Swiss modernist aesthetic) */}
      <div className="max-w-6xl mx-auto min-h-screen bg-white md:border-x border-neutral-200 shadow-[0_0_80px_rgba(0,0,0,0.02)] flex flex-col justify-between">
        
        {/* Main Content Layout */}
        <main className="flex-1">
          {/* Header & Bio Grid */}
          <Hero />

          {/* Core Interactive Projects Panel */}
          <ProjectsSection />

          {/* Tech & Design Arsenal Overview */}
          <SkillsSection />

          {/* Social Guestbook Block */}
          <Guestbook />
        </main>

        {/* Global Structural Footer */}
        <footer className="border-t border-neutral-200 bg-neutral-50 py-8 px-6 md:px-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
            © {new Date().getFullYear()} Camilo. All rights reserved.
          </p>
          <div className="flex gap-6 font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
            <a href="#" className="hover:text-amber-800 transition-colors">Twitter</a>
            <a href="#" className="hover:text-amber-800 transition-colors">GitHub</a>
            <a href="#" className="hover:text-amber-800 transition-colors">ReadCV</a>
          </div>
        </footer>

      </div>
    </div>
  );
}

