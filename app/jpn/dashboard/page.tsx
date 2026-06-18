'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@/lib/auth-context';
import { SAMPLE_CONTRACTS } from '@/lib/data';
import { ContractStatus } from '@/lib/types';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Plus,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  RotateCw,
  Building2,
  MapPin,
  User,
  Calendar,
  BadgeCheck,
} from 'lucide-react';
import Link from 'next/link';

export default function JPNDashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [viewingContract, setViewingContract] = useState<typeof SAMPLE_CONTRACTS[0] | null>(null);

  // Filter contracts for the user's state
  const stateContracts = SAMPLE_CONTRACTS.filter((c) => c.state === user?.state);

  // Calculate statistics
  const stats = {
    total: stateContracts.length,
    draft: stateContracts.filter((c) => c.status === 'Draft').length,
    submitted: stateContracts.filter((c) => c.status === 'Submitted').length,
    approved: stateContracts.filter((c) => c.status === 'Approved').length,
    rejected: stateContracts.filter((c) => c.status === 'Rejected').length,
    revision: stateContracts.filter((c) => c.status === 'Revision').length,
  };

  const statusColors: Record<ContractStatus, string> = {
    Draft: 'status-draft',
    Submitted: 'status-submitted',
    Approved: 'status-approved',
    Rejected: 'status-rejected',
    Revision: 'status-revision',
  };

  const statusIcons: Record<ContractStatus, any> = {
    Draft: Clock,
    Submitted: FileText,
    Approved: CheckCircle,
    Rejected: XCircle,
    Revision: RotateCw,
  };

  const statCards = [
    { title: 'Total Contracts', value: stats.total, icon: FileText, color: 'blue' },
    { title: 'Draft', value: stats.draft, icon: Clock, color: 'gray' },
    { title: 'Submitted', value: stats.submitted, icon: FileText, color: 'blue' },
    { title: 'Approved', value: stats.approved, icon: CheckCircle, color: 'green' },
    { title: 'Rejected', value: stats.rejected, icon: XCircle, color: 'red' },
    { title: 'Revision', value: stats.revision, icon: RotateCw, color: 'orange' },
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 bg-blue-100 text-blue-600',
    green: 'from-green-500 to-green-600 bg-green-100 text-green-600',
    red: 'from-red-500 to-red-600 bg-red-100 text-red-600',
    orange: 'from-orange-500 to-orange-600 bg-orange-100 text-orange-600',
    gray: 'from-gray-500 to-gray-600 bg-gray-100 text-gray-600',
  };

  return (
    <DashboardLayout allowedRole="JPN">
      <div className="p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <p className="text-slate-500 text-sm">Dashboard</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">
            Welcome, {user?.name}!
          </h1>
          <p className="text-slate-600">{user?.state} Dashboard</p>
        </div>

        {/* Status Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {statCards.map((stat) => (
            <div
              key={stat.title}
              className="glass-card p-4 text-center hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-12 h-12 mx-auto mb-3 rounded-xl ${colorClasses[stat.color].split(' ').slice(1).join(' ')} flex items-center justify-center`}
              >
                <stat.icon className={`w-6 h-6 ${colorClasses[stat.color].split(' ').slice(2).join(' ')}`} />
              </div>
              <p className="text-2xl font-display font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-600">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-display font-semibold text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/jpn/contracts"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-glow"
            >
              <Plus className="w-5 h-5" />
              Create New Contract
            </Link>
            <Link
              href="/jpn/contracts"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-xl border border-slate-200 transition-all duration-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:border-slate-600"
            >
              <FileText className="w-5 h-5" />
              View All Contracts
            </Link>
          </div>
        </div>

        {/* Recent Contracts */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-semibold text-slate-900">
              Recent Contracts
            </h2>
            <Link
              href="/jpn/contracts"
              className="text-sm text-primary-600 hover:text-primary-800 font-medium dark:text-primary-400 dark:hover:text-primary-300"
            >
              View All &rarr;
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                <tr>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase dark:text-slate-400 whitespace-nowrap">
                    School
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase dark:text-slate-400 whitespace-nowrap">
                    Company
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase dark:text-slate-400 whitespace-nowrap">
                    State
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase dark:text-slate-400 whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase dark:text-slate-400 whitespace-nowrap">
                    Date
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-right text-xs font-semibold text-slate-600 uppercase dark:text-slate-400 whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {stateContracts.length > 0 ? (
                  stateContracts.map((contract) => (
                    <tr key={contract.id} className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                      <td className="px-3 sm:px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                          <span className="font-medium text-slate-900 text-sm dark:text-white break-words">{contract.school}</span>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-sm text-slate-700 dark:text-slate-300 break-words">{contract.company}</td>
                      <td className="px-3 sm:px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{contract.state}</td>
                      <td className="px-3 sm:px-4 py-3">
                        <span className={`status-badge ${statusColors[contract.status]}`}>
                          {contract.status}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{contract.date}</td>
                      <td className="px-3 sm:px-4 py-3 text-right">
                        <button
                          onClick={() => setViewingContract(contract)}
                          className="text-primary-600 hover:text-primary-800 font-medium text-sm dark:text-primary-400 dark:hover:text-primary-300"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500 dark:text-slate-400">
                      No contracts found. Create your first contract!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* View Contract Modal */}
        {viewingContract && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass-card p-6 w-full max-w-lg">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                  Contract Details
                </h2>
                <button
                  onClick={() => setViewingContract(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-4">
                <DetailRow
                  icon={<FileText className="w-5 h-5" />}
                  label="School"
                  value={viewingContract.school}
                />
                <DetailRow
                  icon={<Building2 className="w-5 h-5" />}
                  label="Company"
                  value={viewingContract.company}
                />
                <DetailRow
                  icon={<MapPin className="w-5 h-5" />}
                  label="State"
                  value={viewingContract.state}
                />
                <DetailRow
                  icon={<User className="w-5 h-5" />}
                  label="Created By"
                  value={viewingContract.createdBy}
                />
                <DetailRow
                  icon={<Calendar className="w-5 h-5" />}
                  label="Date"
                  value={viewingContract.date}
                />
                <DetailRow
                  icon={<BadgeCheck className="w-5 h-5" />}
                  label="Status"
                  value={
                    <span className={`status-badge ${statusColors[viewingContract.status]}`}>
                      {viewingContract.status}
                    </span>
                  }
                />
                {viewingContract.description && (
                  <DetailRow
                    icon={<FileText className="w-5 h-5" />}
                    label="Description"
                    value={viewingContract.description}
                  />
                )}
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button
                  onClick={() => setViewingContract(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-5 h-5 text-primary-600 mt-0.5 dark:text-primary-400">{icon}</div>
      <div className="flex-1">
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <p className="font-medium text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
