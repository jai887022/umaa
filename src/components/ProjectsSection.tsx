import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Code, Palette, Laptop, Sparkles, ArrowUpRight, Filter } from 'lucide-react';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'engineering' | 'design' | 'creative'>('all');

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'engineering':
        return <Code className="w-4 h-4 text-emerald-700" />;
      case 'design':
        return <Palette className="w-4 h-4 text-purple-700" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-700" />;
    }
  };

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'engineering':
        return 'bg-emerald-50 text-emerald-800 border-emerald-100';
      case 'design':
        return 'bg-purple-50 text-purple-800 border-purple-100';
      default:
        return 'bg-amber-50 text-amber-800 border-amber-100';
    }
  };

  return (
    <div className="p-6 md:p-12 border-b border-neutral-200">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-900 tracking-tight mb-2">
              Curated Creations
            </h2>
            <p className="font-sans text-sm text-neutral-500 max-w-md">
              A selection of digital tools, experimental layouts, and utility prototypes built with absolute visual strictness.
            </p>
          </div>

          {/* Filtering Controls */}
          <div className="flex flex-wrap items-center gap-1.5 bg-neutral-100 p-1 rounded-xl self-stretch md:self-auto">
            {(['all', 'design', 'engineering', 'creative'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium font-mono rounded-lg capitalize transition-all duration-200 outline-hidden ${
                  selectedCategory === cat
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
                style={{ contentVisibility: 'auto' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx: number) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between bg-white border border-neutral-200 hover:border-neutral-400 p-6 rounded-xl transition-colors duration-250 hover:shadow-xs relative"
              >
                <div>
                  {/* Category Chip */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium border ${getCategoryTheme(project.category)}`}>
                      {getCategoryIcon(project.category)}
                      <span className="capitalize">{project.category}</span>
                    </span>
                    <span className="font-mono text-xs text-neutral-400">0{idx + 1}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-neutral-900 mb-2 leading-snug group-hover:text-amber-800 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm text-neutral-600 line-clamp-3 leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="font-mono text-[10px] bg-neutral-50 text-neutral-500 border border-neutral-200/60 px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Call to action linkage */}
                  <div className="flex items-center gap-1 text-xs font-mono font-medium text-neutral-900 group-hover:text-amber-800 transition-colors duration-200 cursor-pointer pt-2 border-t border-neutral-100">
                    <span>Explore prototype</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
