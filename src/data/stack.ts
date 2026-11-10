import type { DoodleName, Tone } from '../components/ui/Doodle';

export interface StackGroup {
  id: string;
  label: string;
  icon: DoodleName;
  tone: Tone;
  line: string;
  items: string[];
}

/** The stack, grouped the way a client thinks: platform first, tool second. */
export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'web',
    label: 'Web',
    icon: 'globe',
    tone: 'blue',
    line: 'Sites, stores & dashboards',
    items: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind', 'Vue'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    icon: 'phone',
    tone: 'mint',
    line: 'One codebase → both stores',
    items: ['Flutter', 'React Native', 'Android', 'iOS', 'Kotlin', 'Swift'],
  },
  {
    id: 'desktop',
    label: 'Desktop',
    icon: 'layers',
    tone: 'lilac',
    line: 'Fast native-feel apps',
    items: ['Rust', 'Tauri', 'Electron', 'Windows', 'macOS', 'Linux'],
  },
  {
    id: 'backend',
    label: 'Backend & data',
    icon: 'code',
    tone: 'coral',
    line: 'Secure, efficient servers',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Redis', 'GraphQL'],
  },
  {
    id: 'ai',
    label: 'AI & automation',
    icon: 'ai',
    tone: 'red',
    line: 'Practical, human-reviewed AI',
    items: ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'ElevenLabs', 'n8n'],
  },
  {
    id: 'infra',
    label: 'Infra & payments',
    icon: 'shield',
    tone: 'green',
    line: 'Deployed, monitored, paid',
    items: ['Docker', 'Cloudflare', 'Vercel', 'Stripe', 'PayPal', 'bKash'],
  },
];
