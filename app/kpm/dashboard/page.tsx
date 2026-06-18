'use client';

import { useAuth } from '@/lib/auth-context';
import { DashboardLayout } from '@/components/dashboard-layout';
import { SAMPLE_CONTRACTS, MALAYSIAN_STATES } from '@/lib/data';
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Building2,
  Users,
  Award,
} from 'lucide-react';
import Link from 'next/link';

export default function KPMDashboardPage() {
  const { user } = useAuth();

  // Calculate statistics
  const totalContracts = SAMPLE_CONTRACTS.length;
  const approvedContracts = SAMPLE_CONTRACTS.filter((c) => c.status === 'Approved').length;
  const pendingContracts = SAMPLE_CONTRACTS.filter(
    (c) => c.status === 'Submitted' || c.status === 'Revision'
  ).length;
  const rejectedContracts = SAMPLE_CONTRACTS.filter((c) => c.status === 'Rejected').length;

  // State-wise statistics
  const stateStats = MALAYSIAN_STATES.slice(0, 6).map((state) => {
    const stateContracts = SAMPLE_CONTRACTS.filter((c) => c.state === state);
    return {
      state,
      total: stateContracts.length,
      approved: stateContracts.filter((c) => c.status === 'Approved').length,
    };
  });

  return (
    <DashboardLayout allowedRole="KPM">
      <div className="p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <p className="text-slate-500 text-sm">Dashboard</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">
            Welcome, {user?.name}!
          </h1>
          <p className="text-slate-600">KPM Headquarters Dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Total Contracts"
            value={totalContracts}
            icon={FileText}
            color="blue"
            trend="+12% from last month"
          />
          <StatCard
            title="Approved"
            value={approvedContracts}
            icon={CheckCircle}
            color="green"
            trend="85% approval rate"
          />
          <StatCard
            title="Pending Review"
            value={pendingContracts}
            icon={Clock}
            color="yellow"
            trend="Awaiting action"
          />
          <StatCard
            title="Rejected"
            value={rejectedContracts}
            icon={XCircle}
            color="red"
            trend="Requires revision"
          />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-display font-semibold text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickActionCard
              title="View Contracts"
              description="Manage all contracts"
              icon={FileText}
              href="/kpm/contracts"
              color="blue"
            />
            <QuickActionCard
              title="Manage Schools"
              description="View and edit schools"
              icon={Building2}
              href="/kpm/schools"
              color="purple"
            />
            <QuickActionCard
              title="Manage Companies"
              description="Add/edit companies"
              icon={Award}
              href="/kpm/companies"
              color="green"
            />
            <QuickActionCard
              title="Manage Users"
              description="User administration"
              icon={Users}
              href="/kpm/users"
              color="orange"
            />
          </div>
        </div>

        {/* State-wise Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-semibold text-slate-900 mb-4 dark:text-white">
              Contracts by State
            </h2>
            <div className="space-y-3">
              {stateStats.map((stat) => (
                <div
                  key={stat.state}
                  className="flex items-center justify-between gap-2 p-3 bg-slate-50 rounded-xl dark:bg-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center dark:bg-primary-900">
                      <Building2 className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white break-words">{stat.state}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{stat.total} contracts</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900 dark:text-white">{stat.approved}</p>
                    <p className="text-xs text-green-600 dark:text-green-400">Approved</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-semibold text-slate-900 mb-4 dark:text-white">
              Recent Activity
            </h2>
            <div className="space-y-3">
              {SAMPLE_CONTRACTS.slice(0, 5).map((contract) => (
                <div
                  key={contract.id}
                  className="flex items-center justify-between gap-2 p-3 bg-slate-50 rounded-xl dark:bg-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        contract.status === 'Approved'
                          ? 'bg-green-100 dark:bg-green-900'
                          : contract.status === 'Rejected'
                          ? 'bg-red-100 dark:bg-red-900'
                          : 'bg-blue-100 dark:bg-blue-900'
                      }`}
                    >
                      {contract.status === 'Approved' ? (
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : contract.status === 'Rejected' ? (
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                      ) : (
                        <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white break-words">{contract.school}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{contract.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-900 dark:text-white">{contract.state}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{contract.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-display font-semibold text-slate-900 mb-4 dark:text-white">
            System Performance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 dark:border-blue-700">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <p className="font-medium text-blue-900 dark:text-white">Processing Efficiency</p>
              </div>
              <p className="text-3xl font-display font-bold text-blue-900 dark:text-white">94%</p>
              <p className="text-sm text-blue-700 dark:text-blue-300">On-time processing rate</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200 dark:from-green-900/50 dark:to-green-800/50 dark:border-green-700">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
                <p className="font-medium text-green-900 dark:text-white">Vendor Satisfaction</p>
              </div>
              <p className="text-3xl font-display font-bold text-green-900 dark:text-white">4.8/5</p>
              <p className="text-sm text-green-700 dark:text-green-300">Average vendor rating</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200 dark:from-purple-900/50 dark:to-purple-800/50 dark:border-purple-700">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <p className="font-medium text-purple-900 dark:text-white">Active States</p>
              </div>
              <p className="text-3xl font-display font-bold text-purple-900 dark:text-white">16</p>
              <p className="text-sm text-purple-700 dark:text-purple-300">States participating</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: number;
  icon: any;
  color: 'blue' | 'green' | 'yellow' | 'red';
  trend: string;
}) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600',
    red: 'from-red-500 to-red-600',
  };

  const bgClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    red: 'bg-red-100 text-red-600',
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${bgClasses[color]} flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full dark:text-green-400 dark:bg-transparent text-wrap text-center leading-tight">
          {trend}
        </span>
      </div>
      <p className="text-3xl font-display font-bold text-slate-900 mb-1 dark:text-white">{value}</p>
      <p className="text-slate-600 text-sm dark:text-slate-300">{title}</p>
    </div>
  );
}

function QuickActionCard({
  title,
  description,
  icon: Icon,
  href,
  color,
}: {
  title: string;
  description: string;
  icon: any;
  href: string;
  color: 'blue' | 'purple' | 'green' | 'orange';
}) {
  const colorClasses = {
    blue: 'hover:border-blue-300 hover:shadow-blue-100',
    purple: 'hover:border-purple-300 hover:shadow-purple-100',
    green: 'hover:border-green-300 hover:shadow-green-100',
    orange: 'hover:border-orange-300 hover:shadow-orange-100',
  };

  const iconBgClasses = {
    blue: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600',
    green: 'bg-green-100 text-green-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <Link
      href={href}
      className={`glass-card p-6 hover:shadow-lg transition-all duration-200 ${colorClasses[color]}`}
    >
      <div className={`w-12 h-12 rounded-xl ${iconBgClasses[color]} flex items-center justify-center mb-4`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-display font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </Link>
  );
}
