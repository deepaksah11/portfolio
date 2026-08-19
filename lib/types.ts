export interface SkillItem {
  name: string;
  val: string;
  color: string;
}

export interface SkillCategory {
  title: string;
  desc: string;
  items: SkillItem[];
}

export interface ProjectSpec {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  techStack: string;
  specDetails: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  description: string;
}

export interface Achievement {
  title: string;
  event: string;
  rank?: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface SwarmNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'error';
  text: string;
  groundingSources?: Array<{ uri?: string; title?: string }>;
  timestamp: string;
}

export interface TerminalEntry {
  id: string;
  type: 'user' | 'response' | 'error';
  command?: string;
  content: string;
}
