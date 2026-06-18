'use client';

import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  FileText,
  Building,
  Building2,
  Users,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  role: 'KPM' | 'JPN';
}

export function Sidebar({ role }: SidebarProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = role === 'KPM'
    ? [
        { name: 'Dashboard', href: '/kpm/dashboard', icon: Home },
        { name: 'Contracts', href: '/kpm/contracts', icon: FileText },
        { name: 'Schools', href: '/kpm/schools', icon: Building },
        { name: 'Companies', href: '/kpm/companies', icon: Building2 },
        { name: 'Users', href: '/kpm/users', icon: Users },
      ]
    : [
        { name: 'Dashboard', href: '/jpn/dashboard', icon: Home },
        { name: 'Contracts', href: '/jpn/contracts', icon: FileText },
      ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-gradient-to-b from-primary-900 to-primary-950 text-white dark:from-slate-900 dark:to-slate-950">
      {/* Logo */}
      <div className="p-6 border-b border-white/10 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
            <span className="font-display font-bold text-lg text-white">KPM</span>
          </div>
          <div>
            <h1 className="font-display font-semibold text-sm text-white">KPM-EPEROLEHAN</h1>
            <p className="text-xs text-primary-300 dark:text-slate-400">Contract Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-xs font-medium text-primary-400 dark:text-slate-500 uppercase tracking-wider mb-3 px-4">
          Platform
        </p>
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-white/20 text-white shadow-lg dark:bg-slate-700/50'
                  : 'text-primary-200 hover:text-white hover:bg-white/10 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <link.icon className="w-5 h-5" />
              <span className="font-medium">{link.name}</span>
            </a>
          );
        })}
      </nav>

      {/* Footer - User Info */}
      <div className="p-4 border-t border-white/10 dark:border-slate-700">
        <div className="bg-white/5 rounded-xl p-3 border border-white/10 dark:bg-slate-800/50 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center text-white font-semibold">
              {role === 'KPM' ? 'HA' : 'JA'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{user?.name}</p>
              <p className="text-xs text-primary-400 dark:text-slate-500 truncate">
                {role === 'KPM' ? 'HQ Admin' : user?.state}
              </p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              onClick={toggleTheme}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-primary-300 hover:text-white hover:bg-white/10 dark:text-slate-400 dark:hover:bg-slate-700 rounded-lg transition-all"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="sr-only">Toggle theme</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-primary-300 hover:text-white hover:bg-white/10 dark:text-slate-400 dark:hover:bg-slate-700 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 z-40 flex-shrink-0 transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
