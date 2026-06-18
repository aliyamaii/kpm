'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { SAMPLE_COMPANIES } from '@/lib/data';
import { Company } from '@/lib/types';
import { Search, Plus, Edit2, Trash2, Building2 } from 'lucide-react';

export default function KPMCompaniesPage() {
  const [companies, setCompanies] = useState(SAMPLE_COMPANIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    registrationNumber: '',
  });

  const filteredCompanies = companies.filter((company) => {
    const query = searchQuery.toLowerCase();
    return (
      company.name.toLowerCase().includes(query) ||
      company.registrationNumber.toLowerCase().includes(query)
    );
  });

  const handleAddCompany = () => {
    const newCompany: Company = {
      id: String(companies.length + 1),
      name: formData.name,
      registrationNumber: formData.registrationNumber,
    };
    setCompanies([...companies, newCompany]);
    setShowAddModal(false);
    setFormData({ name: '', registrationNumber: '' });
  };

  const handleEditCompany = () => {
    if (editingCompany) {
      setCompanies(
        companies.map((c) =>
          c.id === editingCompany.id
            ? { ...c, name: formData.name, registrationNumber: formData.registrationNumber }
            : c
        )
      );
      setEditingCompany(null);
      setFormData({ name: '', registrationNumber: '' });
    }
  };

  const handleDeleteCompany = (id: string) => {
    if (confirm('Are you sure you want to delete this company?')) {
      setCompanies(companies.filter((c) => c.id !== id));
    }
  };

  const openEditModal = (company: Company) => {
    setEditingCompany(company);
    setFormData({ name: company.name, registrationNumber: company.registrationNumber });
  };

  return (
    <DashboardLayout allowedRole="KPM">
      <div className="p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <p className="text-slate-500 text-sm">Dashboard &rarr; Companies</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">Companies</h1>
        </div>

        {/* Search Bar */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by name or registration number"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
            <button className="btn-primary w-full sm:w-auto" onClick={() => setShowAddModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Company
            </button>
          </div>
        </div>

        {/* Companies Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Company Name
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Registration Number
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredCompanies.map((company) => (
                  <tr key={company.id} className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center dark:bg-accent-900">
                          <Building2 className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white break-words">{company.name}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-slate-700 dark:text-slate-300">{company.registrationNumber}</td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(company)}
                          className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-400 dark:hover:text-primary-400 dark:hover:bg-primary-900/30"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCompany(company.id)}
                          className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-900/30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Company Modal */}
        {showAddModal && (
          <Modal
            title="Add New Company"
            onClose={() => {
              setShowAddModal(false);
              setFormData({ name: '', registrationNumber: '' });
            }}
            onSubmit={handleAddCompany}
          >
            <CompanyForm formData={formData} setFormData={setFormData} />
          </Modal>
        )}

        {/* Edit Company Modal */}
        {editingCompany && (
          <Modal
            title="Edit Company"
            onClose={() => {
              setEditingCompany(null);
              setFormData({ name: '', registrationNumber: '' });
            }}
            onSubmit={handleEditCompany}
          >
            <CompanyForm formData={formData} setFormData={setFormData} />
          </Modal>
        )}
      </div>
    </DashboardLayout>
  );
}

function CompanyForm({
  formData,
  setFormData,
}: {
  formData: { name: string; registrationNumber: string };
  setFormData: (data: any) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Company Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          placeholder="Enter company name"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Registration Number
        </label>
        <input
          type="text"
          value={formData.registrationNumber}
          onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
          className="input-field"
          placeholder="e.g., 1234567890-T"
          required
        />
      </div>
    </div>
  );
}

function Modal({
  title,
  children,
  onClose,
  onSubmit,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-card p-6 w-full max-w-lg">
        <h2 className="text-xl font-display font-semibold text-slate-900 mb-4">{title}</h2>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
          {children}
          <div className="flex gap-3 justify-end mt-6">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
