'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, DEMO_USERS } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { GraduationCap, Mail, Lock, AlertCircle, Moon, Sun } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 800));

    const success = login(email, password);

    if (success) {
      const user = DEMO_USERS.find((u) => u.email === email);
      if (user?.role === 'KPM') {
        router.push('/kpm/dashboard');
      } else {
        router.push('/jpn/dashboard');
      }
    } else {
      setError('Invalid email or password');
    }

    setIsLoading(false);
  };

  const quickLogin = (userEmail: string, userPassword: string) => {
    setEmail(userEmail);
    setPassword(userPassword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4 transition-colors duration-200">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-accent-500/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-primary-500/20 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 p-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 dark:bg-slate-800/50 dark:hover:bg-slate-700/50 rounded-xl border border-white/20 dark:border-slate-700 text-white transition-all"
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl mb-4 border border-white/20 shadow-xl">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            KPM-EPEROLEHAN
          </h1>
          <p className="text-primary-200 dark:text-slate-300 text-sm">
            Contract Management System
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-card dark:bg-slate-800/80 dark:border-slate-700/50 p-8">
          <h2 className="text-2xl font-display font-semibold text-slate-800 dark:text-white mb-6">
            Sign In
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-2 text-red-600 dark:text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field dark:bg-slate-700/50 dark:border-slate-600 dark:text-white dark:placeholder:text-slate-400 pl-10"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field dark:bg-slate-700/50 dark:border-slate-600 dark:text-white dark:placeholder:text-slate-400 pl-10"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 text-center">
              Demo Accounts (Quick Login)
            </p>
            <div className="space-y-2">
              <button
                onClick={() => quickLogin('kpm@eperolehan.gov.my', 'kpm123')}
                className="w-full p-3 text-left rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-700/50 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-600"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">KPM Admin</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">kpm@eperolehan.gov.my</p>
                  </div>
                  <span className="text-xs bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300 px-2 py-1 rounded-full">
                    HQ
                  </span>
                </div>
              </button>
              <button
                onClick={() => quickLogin('jpn.johor@eperolehan.gov.my', 'jpn123')}
                className="w-full p-3 text-left rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-700/50 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-600"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">JPN Johor Admin</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">jpn.johor@eperolehan.gov.my</p>
                  </div>
                  <span className="text-xs bg-accent-100 text-accent-700 dark:bg-accent-900/50 dark:text-accent-300 px-2 py-1 rounded-full">
                    State
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-primary-200 dark:text-slate-400 text-sm mt-6">
          © 2026 Kementerian Pendidikan Malaysia. All rights reserved.
        </p>
      </div>
    </div>
  );
}
