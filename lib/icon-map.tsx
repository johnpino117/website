import {
  AlertCircle,
  Ban,
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Code,
  Cog,
  DollarSign,
  Download,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Lightbulb,
  LineChart,
  type LucideIcon,
  Mail,
  MessageSquare,
  Phone,
  PiggyBank,
  Rabbit,
  Rocket,
  Scale,
  Search,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Zap,
  // Add more icons as needed
} from 'lucide-react';

// Map of icon names to Lucide components
const iconMap: Record<string, LucideIcon> = {
  'alert-circle': AlertCircle,
  ban: Ban,
  'bar-chart': BarChart3,
  'book-open': BookOpen,
  brain: Brain,
  briefcase: Briefcase,
  building: Building2,
  calendar: Calendar,
  'check-circle': CheckCircle2,
  clock: Clock,
  code: Code,
  cog: Cog,
  'dollar-sign': DollarSign,
  download: Download,
  'graduation-cap': GraduationCap,
  handshake: Handshake,
  'heart-handshake': HeartHandshake,
  lightbulb: Lightbulb,
  'line-chart': LineChart,
  mail: Mail,
  'message-square': MessageSquare,
  phone: Phone,
  'piggy-bank': PiggyBank,
  rabbit: Rabbit,
  rocket: Rocket,
  scale: Scale,
  search: Search,
  shield: Shield,
  sparkles: Sparkles,
  target: Target,
  'trending-up': TrendingUp,
  trophy: Trophy,
  'user-check': UserCheck,
  users: Users,
  zap: Zap,
  // Add more mappings as needed
};

// Default icon to use if the requested icon is not found
const defaultIcon = AlertCircle;

/**
 * Get a Lucide icon component by name
 * @param iconName The name of the icon to retrieve
 * @returns The corresponding Lucide icon component or a default icon if not found
 */
export function getIconByName(iconName: string): LucideIcon {
  // Convert to lowercase and handle both kebab-case and camelCase
  const normalizedName = iconName.toLowerCase();
  return iconMap[normalizedName] || defaultIcon;
}
