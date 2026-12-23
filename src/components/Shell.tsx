import {
  Bell,
  Building2,
  CalendarDays,
  ChevronDown,
  Compass,
  FlaskConical,
  GraduationCap,
  IdCard,
  Mail,
  Newspaper,
  QrCode,
  Rocket,
  Sparkle,
  Users,
} from 'lucide-react';
import { student } from '../data';

const top = [
  { icon: Compass, label: 'Home' },
  { icon: Building2, label: 'Jobs', active: true },
  { icon: GraduationCap, label: 'Career center' },
  { icon: Sparkle, label: 'Jobs toolkit', badge: 'Beta' },
];
const middle = [
  { icon: Mail, label: 'Inbox' },
  { icon: CalendarDays, label: 'Events' },
  { icon: Users, label: 'People' },
  { icon: IdCard, label: 'Employers' },
  { icon: Newspaper, label: 'Feed' },
];
const ai = [
  { icon: FlaskConical, label: 'AI Skills Studio', dot: true },
  { icon: Rocket, label: 'Showcase' },
];

type Item = { icon: typeof Compass; label: string; active?: boolean; badge?: string; dot?: boolean };

function NavItem({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <a href="#" className={`nav-item${item.active ? ' active' : ''}`} onClick={(e) => e.preventDefault()}>
      <Icon size={20} strokeWidth={1.6} />
      <span>{item.label}</span>
      {item.badge && <span className="nav-badge">{item.badge}</span>}
      {item.dot && <span className="nav-dot" />}
    </a>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand" aria-label="Handshake prototype">
        <span>H</span>
      </div>
      <nav>
        {top.map((i) => <NavItem key={i.label} item={i} />)}
        <hr />
        {middle.map((i) => <NavItem key={i.label} item={i} />)}
        <hr />
        {ai.map((i) => <NavItem key={i.label} item={i} />)}
        <hr />
        <div className="nav-group">
          <ChevronDown size={18} /> AI work
        </div>
        {['Projects', 'Payments', 'Referrals'].map((l) => (
          <a key={l} href="#" className="nav-sub" onClick={(e) => e.preventDefault()}>
            {l}
          </a>
        ))}
      </nav>
      <button className="get-app">
        <QrCode size={18} /> Get the app
      </button>
    </aside>
  );
}

export function TopBar() {
  return (
    <header className="topbar">
      <div className="tabs">
        <span className="tabs-title">Jobs</span>
        <span className="tab active">Search</span>
        <span className="tab">Saved</span>
      </div>
      <div className="topbar-right">
        <Bell size={22} strokeWidth={1.6} />
        <span className="avatar">{student.initials}</span>
      </div>
    </header>
  );
}

export function PrototypeLabel() {
  return (
    <div className="proto-label">
      <span className="proto-dot" /> Prototype with made-up data
    </div>
  );
}
