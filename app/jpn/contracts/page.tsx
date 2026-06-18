'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@/lib/auth-context';
import { SAMPLE_CONTRACTS, MALAYSIAN_STATES } from '@/lib/data';
import { ContractStatus } from '@/lib/types';
import {
  Search,
  Download,
  Plus,
  FileText,
  Eye,
  Calendar,
  Filter,
  Building2,
  MapPin,
  User,
  BadgeCheck,
} from 'lucide-react';

export default function JPNContractsPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewingContract, setViewingContract] = useState<typeof SAMPLE_CONTRACTS[0] | null>(null);
  const [contracts, setContracts] = useState<typeof SAMPLE_CONTRACTS>([]);

  const itemsPerPage = 10;

  // Update contracts when user state changes
  useEffect(() => {
    if (user?.state) {
      setContracts(SAMPLE_CONTRACTS.filter((c) => c.state === user.state));
    }
  }, [user?.state]);

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.company.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || contract.status === statusFilter;

    let matchesDateRange = true;
    if (dateFrom && dateTo) {
      const contractDate = new Date(contract.date);
      matchesDateRange =
        contractDate >= new Date(dateFrom) && contractDate <= new Date(dateTo);
    }

    return matchesSearch && matchesStatus && matchesDateRange;
  });

  const totalPages = Math.ceil(filteredContracts.length / itemsPerPage);
  const paginatedContracts = filteredContracts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setDateFrom('');
    setDateTo('');
  };

  const exportData = (format: 'excel' | 'pdf') => {
    alert(`Exporting contracts as ${format.toUpperCase()}...`);
  };

  const handleCreateContract = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newContract = {
      id: String(contracts.length + 1),
      school: formData.get('school') as string,
      company: formData.get('company') as string,
      state: user?.state || '',
      createdBy: user?.name || '',
      status: 'Draft' as ContractStatus,
      date: new Date().toISOString().split('T')[0],
      description: formData.get('description') as string,
    };
    setContracts([newContract, ...contracts]);
    setShowCreateModal(false);
  };

  const statusColors: Record<ContractStatus, string> = {
    Draft: 'status-draft',
    Submitted: 'status-submitted',
    Approved: 'status-approved',
    Rejected: 'status-rejected',
    Revision: 'status-revision',
  };

  return (
    <DashboardLayout allowedRole="JPN">
      <div className="p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <p className="text-slate-500 text-sm">Dashboard &rarr; Contracts</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">Contracts</h1>
        </div>

        {/* Filters */}
        <div className="glass-card p-6 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field min-w-[150px]"
            >
              <option value="All">All Statuses</option>
              <option value="Draft">Draft</option>
              <option value="Submitted">Submitted</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Revision">Revision</option>
            </select>

            <div className="flex items-center gap-2">
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="input-field"
              />
              <span className="text-slate-500 dark:text-slate-400">to</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="input-field"
              />
            </div>

            <button onClick={handleClearFilters} className="btn-secondary">
              <Filter className="w-4 h-4 mr-2" />
              Clear
            </button>

            <div className="flex gap-2 flex-wrap justify-end w-full mt-2 sm:mt-0 sm:w-auto sm:ml-auto">
              <button onClick={() => exportData('excel')} className="btn-secondary">
                <Download className="w-4 h-4 mr-2" />
                Excel
              </button>
              <button onClick={() => exportData('pdf')} className="btn-secondary">
                <Download className="w-4 h-4 mr-2" />
                PDF
              </button>
              <button onClick={() => setShowCreateModal(true)} className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                Create Contract
              </button>
            </div>
          </div>
        </div>

        {/* Contracts Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                <tr>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    School
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Company
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    State
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Created By
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Date
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {paginatedContracts.length > 0 ? (
                  paginatedContracts.map((contract) => (
                    <tr key={contract.id} className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                      <td className="px-3 sm:px-4 md:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center dark:bg-primary-900">
                            <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                          </div>
                          <span className="font-medium text-slate-900 dark:text-white break-words">{contract.school}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{contract.company}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{contract.state}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{contract.createdBy}</td>
                      <td className="px-3 sm:px-4 md:px-6 py-4">
                        <span className={`status-badge ${statusColors[contract.status]}`}>
                          {contract.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{contract.date}</td>
                      <td className="px-6 py-4 text-right">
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
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                      No contracts found. Create your first contract!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 dark:bg-slate-800 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Page {currentPage} of {totalPages || 1}
            </p>
            <div className="flex gap-2 flex-wrap justify-center">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors dark:bg-slate-700 dark:border-slate-600 dark:hover:bg-slate-600 dark:text-white"
              >
                Previous
              </button>
              {[...Array(totalPages || 1)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    currentPage === i + 1
                      ? 'bg-primary-600 text-white'
                      : 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 dark:bg-slate-700 dark:border-slate-600 dark:hover:bg-slate-600 dark:text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors dark:bg-slate-700 dark:border-slate-600 dark:hover:bg-slate-600 dark:text-white"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Create Contract Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-display font-semibold text-slate-900 mb-4 dark:text-white">
                Create New Contract
              </h2>
              <form onSubmit={handleCreateContract} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300">
                    School
                  </label>
                  <select name="school" required className="input-field">
                    <option value="">Select a school...</option>
                    <option>KOLEJ TINGKATAN ENAM PONTIAN</option>
                    <option>SMK Sultan Abu Bakar</option>
                    <option>SMK Convent Johor Bahru</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300">
                    Company
                  </label>
                  <select name="company" required className="input-field">
                    <option value="">Select a company...</option>
                    <option>ULTRACK</option>
                    <option>TechCorp Malaysia</option>
                    <option>ABC Solutions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 dark:text-slate-300">
                    Description
                  </label>
                  <textarea
                    name="description"
                    className="input-field"
                    rows={3}
                    placeholder="Contract description..."
                  />
                </div>
                <div className="flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Create Contract
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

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
