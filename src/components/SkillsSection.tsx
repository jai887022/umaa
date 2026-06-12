import { ComponentType } from 'react';
import { SKILLS } from '../data';
import { 
  Code, 
  Layers, 
  Palette, 
  Zap, 
  Cpu, 
  Flame, 
  Terminal, 
  Type, 
  LayoutGrid, 
  Eye 
} from 'lucide-react';

// Maps string icons to actual Lucide component imports
const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  Code,
  Layers,
  Palette,
  Zap,
  Cpu,
  Flame,
  Terminal,
  Type,
  LayoutGrid,
  Eye,
};

export default function SkillsSection() {
  const categories = ['Frontend', 'Backend & Tools', 'Product Design'] as const;

  return (
    <div className="p-6 md:p-12 border-b border-neutral-200 bg-neutral-50/20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 text-center md:text-left">
          <h2 className="font-display text-2xl font-bold text-neutral-900 tracking-tight mb-2">
            Technological & Craft Arsenal
          </h2>
          <p className="font-sans text-sm text-neutral-500 max-w-md">
            The programming languages, frameworks, development models, and architectural standards I work with daily.
          </p>
        </div>

        {/* Categories Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => {
            const categorizedSkills = SKILLS.filter(s => s.category === category);

            return (
              <div 
                key={category}
                className="bg-white border border-neutral-200/80 p-6 rounded-xl shadow-xs hover:border-neutral-300 transition-colors duration-200"
              >
                <h3 className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4 pb-2 border-b border-neutral-100">
                  {category}
                </h3>

                <ul className="space-y-3.5">
                  {categorizedSkills.map((skill) => {
                    const IconComponent = ICON_MAP[skill.iconName] || Code;
                    
                    return (
                      <li 
                        key={skill.name}
                        className="flex items-center gap-3 group"
                      >
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-neutral-50 border border-neutral-200/50 group-hover:bg-amber-50 group-hover:border-amber-200 transition-colors duration-200">
                          <IconComponent className="w-4 h-4 text-neutral-600 group-hover:text-amber-800 transition-colors duration-200" />
                        </div>
                        <span className="font-sans text-sm font-medium text-neutral-700 group-hover:text-neutral-900 transition-colors duration-150">
                          {skill.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
