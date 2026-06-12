import { Project, Skill, Message } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Typographic Playground',
    description: 'A high-contrast interactive layout builder inspired by Swiss modernist posters. Controls typography scale, tracking, and leading in real-time.',
    category: 'design',
    tags: ['React', 'CSS Grid', 'Typography'],
    link: '#',
  },
  {
    id: '2',
    title: 'Minimalist Markdown Compiler',
    description: 'A lightning-fast client-side markdown compiler featuring double-pane vertical layouts, instant word metrics, and custom theme presets.',
    category: 'engineering',
    tags: ['TypeScript', 'RegEx', 'Local Storage'],
    link: '#',
  },
  {
    id: '3',
    title: 'Ambient Sound Synthesizer',
    description: 'An interactive Web Audio API synthesizer that produces procedural ambient rain, wind, and distant static tracks based on local mouse movement.',
    category: 'creative',
    tags: ['Web Audio API', 'React Hooks', 'SVG Animation'],
    link: '#',
  },
  {
    id: '4',
    title: 'Responsive Grid Prototyper',
    description: 'A canvas utility that generates semantic, responsive CSS flexbox/grid classes dynamically with real-time interactive coordinate tracking.',
    category: 'engineering',
    tags: ['Framer Motion', 'Tailwind', 'Canvas'],
    link: '#',
  },
  {
    id: '5',
    title: 'Brutalist Color Palette Forge',
    description: 'Generates high-contrast color pairings mapped to strict WCAG accessibility guidelines, featuring terminal-style clipboard exports.',
    category: 'design',
    tags: ['Color Math', 'WCAG 2.1', 'Contrast Ratio'],
    link: '#',
  },
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'TypeScript', category: 'Frontend', iconName: 'Code' },
  { name: 'React 19', category: 'Frontend', iconName: 'Layers' },
  { name: 'Tailwind CSS v4', category: 'Frontend', iconName: 'Palette' },
  { name: 'Framer Motion', category: 'Frontend', iconName: 'Zap' },
  // Backend & Tools
  { name: 'Node.js', category: 'Backend & Tools', iconName: 'Cpu' },
  { name: 'Vite Bundler', category: 'Backend & Tools', iconName: 'Flame' },
  { name: 'Git & Command Line', category: 'Backend & Tools', iconName: 'Terminal' },
  // Product Design
  { name: 'Typography Pairing', category: 'Product Design', iconName: 'Type' },
  { name: 'Swiss Modernism', category: 'Product Design', iconName: 'LayoutGrid' },
  { name: 'WCAG Accessibility', category: 'Product Design', iconName: 'Eye' },
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'init-1',
    author: 'Elena Rostova',
    role: 'Creative Director',
    content: 'The minimalist aesthetic here is incredibly striking! The negative spacing and focus on clean layout is refreshing.',
    timestamp: '2026-06-11 14:32',
    emotion: '✨ Inspiring',
  },
  {
    id: 'init-2',
    author: 'Daisuke Tanaka',
    role: 'Staff Engineer',
    content: 'Clean code structure and excellent typography choices. Love how tactile the filter transitions feel.',
    timestamp: '2026-06-11 18:15',
    emotion: '☕ Warm',
  },
];
