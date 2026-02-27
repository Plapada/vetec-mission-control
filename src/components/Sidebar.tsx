'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  ShoppingBag,
  Stethoscope,
  CheckSquare,
  Brain,
  Cable,
  Settings,
  Zap,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Command Center', icon: LayoutDashboard },
  { href: '/ecommerce', label: 'E-commerce', icon: ShoppingBag },
  { href: '/vet', label: 'Vetec Distribution', icon: Stethoscope },
  { href: '/tasks', label: 'Operations', icon: CheckSquare },
  { href: '/brain', label: 'Corporate Brain', icon: Brain },
  { href: '/connections', label: 'Connections', icon: Cable },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <Image
          src="/logo-vetec.png"
          alt="Vetec"
          width={36}
          height={36}
          priority
          style={{ objectFit: 'contain', borderRadius: 6 }}
        />
        <div className="sidebar-logo-text">
          <span className="sidebar-logo-title">Mission Control</span>
          <span className="sidebar-logo-version">Vetec & E-commerce v1.0</span>
        </div>
      </div>

      {/* AI Status */}
      <div className="sidebar-ai-status">
        <div className="ai-status-dot" />
        <div className="ai-status-info">
          <span className="ai-status-label">AI Agents</span>
          <span className="ai-status-text">MiniMax & Kimi Online</span>
        </div>
        <Zap size={14} className="ai-status-icon" />
      </div>

      {/* Navigation */}
      <div className="sidebar-section-label">Menu</div>
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-user">
          <div className="sidebar-avatar">P</div>
          <div>
            <div className="sidebar-user-name">Pedro</div>
            <div className="sidebar-user-role">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
