'use client';

import { Sidebar } from './sidebar';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  allowedRole: 'KPM' | 'JPN';
}

export function DashboardLayout({ children, allowedRole }: DashboardLayoutProps) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Small delay to avoid flash during client-side navigation
    const timer = setTimeout(() => {
      setIsChecking(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isChecking) {
      if (!isAuthenticated) {
        router.push('/');
      } else if (user && user.role !== allowedRole) {
        // Redirect to appropriate dashboard
        if (user.role === 'KPM') {
          router.push('/kpm/dashboard');
        } else {
          router.push('/jpn/dashboard');
        }
      }
    }
  }, [isChecking, isAuthenticated, user, allowedRole, router]);

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated || (user && user.role !== allowedRole)) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      <Sidebar role={user?.role || 'KPM'} />
      <main className="flex-1 min-h-screen">
        {children}
      </main>
    </div>
  );
}
