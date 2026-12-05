import { BriefcaseBusiness, CalendarDays, CreditCard, MessagesSquare, ScanLine, Smartphone } from 'lucide-react';

const icons = { briefcase: BriefcaseBusiness, calendar: CalendarDays, card: CreditCard, loop: MessagesSquare, score: ScanLine, mobile: Smartphone };

export function FeatureIcon({ name, size = 20 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons];
  return <Icon size={size} strokeWidth={1.65} />;
}
