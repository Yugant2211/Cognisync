import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Video, Brain, Settings, Users,
  Menu, X, ChevronDown, Bell, Stethoscope,
  Activity,
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface SidebarProps {
  role: 'patient' | 'therapist';
  onRoleChange: (role: 'patient' | 'therapist') => void;
}

const patientNav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/session/001', icon: Video, label: 'Sessions' },
  { to: '/coach', icon: Brain, label: 'AI Coach' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

const therapistNav = [
  { to: '/therapist', icon: LayoutDashboard, label: 'Overview' },
  { to: '/session/001', icon: Video, label: 'Sessions' },
  { to: '/patients', icon: Users, label: 'Patients' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ role, onRoleChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = role === 'patient' ? patientNav : therapistNav;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 px-4 py-5 border-b border-gray-100',
        collapsed && 'justify-center px-2'
      )}>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-pill"
          style={{ background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' }}
        >
          <Activity className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-lg text-gray-800" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            CogniSync
          </span>
        )}
      </div>

      {/* Role Toggle */}
      <div className={cn('px-3 py-3 border-b border-gray-100', collapsed && 'px-1')}>
        {!collapsed ? (
          <div className="flex rounded-xl overflow-hidden border border-gray-200 text-xs font-semibold">
            <button
              onClick={() => onRoleChange('patient')}
              className={cn(
                'flex-1 py-2 transition-all duration-200',
                role === 'patient'
                  ? 'text-white'
                  : 'text-gray-500 hover:text-primary bg-white'
              )}
              style={role === 'patient' ? { background: 'linear-gradient(to right, #6D6BEA, #8B7CF7)' } : {}}
            >
              Patient
            </button>
            <button
              onClick={() => onRoleChange('therapist')}
              className={cn(
                'flex-1 py-2 transition-all duration-200',
                role === 'therapist'
                  ? 'text-white'
                  : 'text-gray-500 hover:text-primary bg-white'
              )}
              style={role === 'therapist' ? { background: 'linear-gradient(to right, #6D6BEA, #8B7CF7)' } : {}}
            >
              Therapist
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <button
              onClick={() => onRoleChange('patient')}
              className={cn(
                'w-full p-2 rounded-lg flex items-center justify-center transition-all',
                role === 'patient' ? 'text-white' : 'text-gray-400'
              )}
              style={role === 'patient' ? { background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' } : {}}
              title="Patient View"
            >
              <Users className="w-4 h-4" />
            </button>
            <button
              onClick={() => onRoleChange('therapist')}
              className={cn(
                'w-full p-2 rounded-lg flex items-center justify-center transition-all',
                role === 'therapist' ? 'text-white' : 'text-gray-400'
              )}
              style={role === 'therapist' ? { background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' } : {}}
              title="Therapist View"
            >
              <Stethoscope className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                collapsed && 'justify-center px-2',
                isActive
                  ? 'text-primary bg-primary/10 font-semibold'
                  : 'text-gray-500 hover:text-primary hover:bg-primary/5'
              )
            }
            title={collapsed ? label : undefined}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>

      {/* User + Collapse */}
      <div className={cn('p-3 border-t border-gray-100', collapsed && 'px-1')}>
        {!collapsed && (
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer mb-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' }}
            >
              {role === 'patient' ? 'AR' : 'PS'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">
                {role === 'patient' ? 'Alex Rivera' : 'Dr. Priya Sharma'}
              </p>
              <p className="text-xs text-gray-400 truncate capitalize">{role}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col h-screen sticky top-0 bg-white border-r border-gray-100 transition-all duration-300 flex-shrink-0',
          collapsed ? 'w-16' : 'w-60'
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile hamburger */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-white shadow-card border border-gray-100"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5 text-gray-700" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 bg-white h-full shadow-2xl">
            <button
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}

// Top nav / header bar
interface TopNavProps {
  title: string;
  subtitle?: string;
}

export function TopNav({ title, subtitle }: TopNavProps) {
  return (
    <div className="flex items-center justify-between mb-6 lg:mb-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
          {title}
        </h1>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <button
          className="relative p-2.5 rounded-xl bg-white border border-gray-100 shadow-card hover:shadow-card-hover transition-all"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
        </button>
      </div>
    </div>
  );
}
