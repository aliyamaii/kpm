'use client';

import { useAuth } from '@/lib/auth-context';
import { DashboardLayout } from '@/components/dashboard-layout';
import { SAMPLE_CONTRACTS, MALAYSIAN_STATES, SAMPLE_SCHOOLS, SAMPLE_COMPANIES } from '@/lib/data';
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Building2,
  Users,
  Award,
  PieChart,
  BarChart3,
  LineChart,
} from 'lucide-react';
import Link from 'next/link';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart as RechartsLineChart,
  Line,
} from 'recharts';

export default function KPMDashboardPage() {
  const { user } = useAuth();

  // Calculate statistics
  const totalContracts = SAMPLE_CONTRACTS.length;
  const approvedContracts = SAMPLE_CONTRACTS.filter((c) => c.status === 'Approved').length;
  const pendingContracts = SAMPLE_CONTRACTS.filter(
    (c) => c.status === 'Submitted' || c.status === 'Revision'
  ).length;
  const rejectedContracts = SAMPLE_CONTRACTS.filter((c) => c.status === 'Rejected').length;
  const draftContracts = SAMPLE_CONTRACTS.filter((c) => c.status === 'Draft').length;

  // Status distribution data for donut chart
  const statusDistribution = [
    { name: 'Approved', value: approvedContracts, color: '#22c55e' },
    { name: 'Pending', value: pendingContracts, color: '#3b82f6' },
    { name: 'Rejected', value: rejectedContracts, color: '#ef4444' },
    { name: 'Draft', value: draftContracts, color: '#64748b' },
  ];

  // Monthly submission trends data (last 6 months)
  const getMonthlyTrends = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const trendData = months.map((month, index) => {
      // Generate realistic increasing trend
      const baseValue = 15 + (index * 8) + Math.floor(Math.random() * 10);
      return {
        month,
        submissions: baseValue,
        approved: Math.floor(baseValue * 0.75),
        rejected: Math.floor(baseValue * 0.1),
      };
    });
    return trendData;
  };

  const monthlyTrends = getMonthlyTrends();

  // State-wise contract data for bar chart
  const getStateData = () => {
    return MALAYSIAN_STATES.map((state) => ({
      state: state.replace('Kuala Lumpur', 'KL').replace('Pulau Pinang', 'Penang'),
      total: SAMPLE_CONTRACTS.filter((c) => c.state === state).length,
      approved: SAMPLE_CONTRACTS.filter((c) => c.state === state && c.status === 'Approved').length,
    }))
      .filter((s) => s.total > 0)
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);
  };

  const stateData = getStateData();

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
          <h1 className="text-2xl font-display font-semibold text-slate-900 dark:text-white">
            Welcome, {user?.name}!
          </h1>
          <p className="text-slate-600 dark:text-slate-400">KPM Headquarters Dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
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
          <StatCard
            title="Total Schools"
            value={SAMPLE_SCHOOLS.length}
            icon={Building2}
            color="purple"
            trend="Across 16 states"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Donut Chart - Submission by Status */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                Submission by Status
              </h2>
              <PieChart className="w-5 h-5 text-slate-400 dark:text-slate-500" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsPieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={{ fontSize: 11, formatter: ({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%` }}
                  labelLine={false}
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    color: '#1e293b',
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {statusDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Line Chart - Submission Trends */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                Submission Trends
              </h2>
              <LineChart className="w-5 h-5 text-slate-400 dark:text-slate-500" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsLineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis
                  dataKey="month"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    color: '#1e293b',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="submissions"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  name="Total Submissions"
                />
                <Line
                  type="monotone"
                  dataKey="approved"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: '#22c55e', r: 4 }}
                  name="Approved"
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Submission by State */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                Submission by State
              </h2>
              <BarChart3 className="w-5 h-5 text-slate-400 dark:text-slate-500" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={stateData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis
                  type="number"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="state"
                  width={100}
                  stroke="#64748b"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    color: '#1e293b',
                  }}
                />
                <Legend />
                <Bar dataKey="total" fill="#3b82f6" name="Total" radius={[0, 4, 4, 0]} />
                <Bar dataKey="approved" fill="#22c55e" name="Approved" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-display font-semibold text-slate-900 mb-4 dark:text-white">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickActionCard
              title="View Contracts"
              description={`Manage ${totalContracts} contracts`}
              icon={FileText}
              href="/kpm/contracts"
              color="blue"
            />
            <QuickActionCard
              title="Manage Schools"
              description={`${SAMPLE_SCHOOLS.length} schools registered`}
              icon={Building2}
              href="/kpm/schools"
              color="purple"
            />
            <QuickActionCard
              title="Manage Companies"
              description={`${SAMPLE_COMPANIES.length} companies listed`}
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
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  trend: string;
}) {
  const bgClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600',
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
      <h3 className="font-display font-semibold text-slate-900 mb-1 dark:text-white">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
    </Link>
  );
}
