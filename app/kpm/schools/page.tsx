'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { SAMPLE_SCHOOLS, MALAYSIAN_STATES } from '@/lib/data';
import { School } from '@/lib/types';
import { Search, Plus, Edit2, Trash2, Building, MapPin } from 'lucide-react';

export default function KPMSchoolsPage() {
  const [schools, setSchools] = useState(SAMPLE_SCHOOLS);
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    state: '',
  });

  const filteredSchools = schools.filter((school) => {
    const matchesSearch =
      school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      school.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = stateFilter === 'All' || school.state === stateFilter;
    return matchesSearch && matchesState;
  });

  const handleAddSchool = () => {
    const newSchool: School = {
      id: String(schools.length + 1),
      name: formData.name,
      code: formData.code,
      state: formData.state,
    };
    setSchools([...schools, newSchool]);
    setShowAddModal(false);
    setFormData({ name: '', code: '', state: '' });
  };

  const handleEditSchool = () => {
    if (editingSchool) {
      setSchools(
        schools.map((s) =>
          s.id === editingSchool.id
            ? { ...s, name: formData.name, code: formData.code, state: formData.state }
            : s
        )
      );
      setEditingSchool(null);
      setFormData({ name: '', code: '', state: '' });
    }
  };

  const handleDeleteSchool = (id: string) => {
    if (confirm('Are you sure you want to delete this school?')) {
      setSchools(schools.filter((s) => s.id !== id));
    }
  };

  const openEditModal = (school: School) => {
    setEditingSchool(school);
    setFormData({ name: school.name, code: school.code, state: school.state });
  };

  return (
    <DashboardLayout allowedRole="KPM">
      <div className="p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <p className="text-slate-500 text-sm">Dashboard &rarr; Schools</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">Schools</h1>
        </div>

        {/* Filters */}
        <div className="glass-card p-6 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search schools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="input-field min-w-[150px]"
            >
              <option value="All">All States</option>
              {MALAYSIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary w-full sm:w-auto sm:ml-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add School
            </button>
          </div>
        </div>

        {/* Schools Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    School Name
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    School Code
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    State
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredSchools.map((school) => (
                  <tr key={school.id} className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center dark:bg-primary-900">
                          <Building className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white break-words">{school.name}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-slate-700 dark:text-slate-300">{school.code}</td>
                    <td className="px-4 sm:px-6 py-4 text-slate-700 dark:text-slate-300">{school.state}</td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(school)}
                          className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-400 dark:hover:text-primary-400 dark:hover:bg-primary-900/30"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSchool(school.id)}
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

        {/* Add School Modal */}
        {showAddModal && (
          <Modal
            title="Add New School"
            onClose={() => {
              setShowAddModal(false);
              setFormData({ name: '', code: '', state: '' });
            }}
            onSubmit={handleAddSchool}
          >
            <SchoolForm formData={formData} setFormData={setFormData} />
          </Modal>
        )}

        {/* Edit School Modal */}
        {editingSchool && (
          <Modal
            title="Edit School"
            onClose={() => {
              setEditingSchool(null);
              setFormData({ name: '', code: '', state: '' });
            }}
            onSubmit={handleEditSchool}
          >
            <SchoolForm formData={formData} setFormData={setFormData} />
          </Modal>
        )}
      </div>
    </DashboardLayout>
  );
}

function SchoolForm({
  formData,
  setFormData,
}: {
  formData: { name: string; code: string; state: string };
  setFormData: (data: any) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          School Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          placeholder="Enter school name"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          School Code
        </label>
        <input
          type="text"
          value={formData.code}
          onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          className="input-field"
          placeholder="Enter school code"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          State
        </label>
        <select
          value={formData.state}
          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
          className="input-field"
          required
        >
          <option value="">Select a state...</option>
          {MALAYSIAN_STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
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
