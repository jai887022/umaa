export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'engineering' | 'design' | 'creative';
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend & Tools' | 'Product Design';
  iconName: string;
}

export interface Message {
  id: string;
  author: string;
  role: string;
  content: string;
  timestamp: string;
  emotion: string;
}
