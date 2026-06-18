'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { DEMO_USERS } from '@/lib/auth-context';
import { MALAYSIAN_STATES } from '@/lib/data';
import { User } from '@/lib/types';
import { Search, Plus, Edit2, Trash2, User as UserIcon, Mail, MapPin } from 'lucide-react';

export default function KPMUsersPage() {
  const [users, setUsers] = useState<User[]>(DEMO_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'JPN' as 'KPM' | 'JPN',
    state: '',
  });

  const filteredUsers = users.filter((user) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query);
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = () => {
    const newUser: User = {
      id: String(users.length + 1),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      state: formData.role === 'JPN' ? formData.state : undefined,
    };
    setUsers([...users, newUser]);
    setShowAddModal(false);
    setFormData({ name: '', email: '', password: '', role: 'JPN', state: '' });
  };

  const handleEditUser = () => {
    if (editingUser) {
      setUsers(
        users.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                state: formData.role === 'JPN' ? formData.state : undefined,
              }
            : u
        )
      );
      setEditingUser(null);
      setFormData({ name: '', email: '', password: '', role: 'JPN', state: '' });
    }
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
      state: user.state || '',
    });
  };

  return (
    <DashboardLayout allowedRole="KPM">
      <div className="p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <p className="text-slate-500 text-sm">Dashboard &rarr; Users</p>
          <h1 className="text-2xl font-display font-semibold text-slate-900">User Management</h1>
        </div>

        {/* Filters */}
        <div className="glass-card p-6 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input-field min-w-[150px]"
            >
              <option value="All">All Roles</option>
              <option value="KPM">KPM (HQ Admin)</option>
              <option value="JPN">JPN (State Admin)</option>
            </select>

            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary w-full sm:w-auto sm:ml-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                <tr>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Name
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Email
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    Role
                  </th>
                  <th className="px-3 sm:px-4 md:px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider dark:text-slate-400 whitespace-nowrap">
                    State
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-700/50">
                    <td className="px-3 sm:px-4 md:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white break-words">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 text-slate-700 dark:text-slate-300 break-all text-sm">{user.email}</td>
                    <td className="px-3 sm:px-4 md:px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${
                          user.role === 'KPM'
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                        }`}
                      >
                        <UserIcon className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{user.role === 'KPM' ? 'HQ Administrator' : 'JPN Administrator'}</span>
                        <span className="sm:hidden">{user.role === 'KPM' ? 'HQ' : 'JPN'}</span>
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 text-slate-700 dark:text-slate-300">{user.state || '-'}</td>
                    <td className="px-3 sm:px-4 md:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(user)}
                          className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-400 dark:hover:text-primary-400 dark:hover:bg-primary-900/30"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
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

        {/* Add User Modal */}
        {showAddModal && (
          <Modal
            title="Add New User"
            onClose={() => {
              setShowAddModal(false);
              setFormData({ name: '', email: '', password: '', role: 'JPN', state: '' });
            }}
            onSubmit={handleAddUser}
          >
            <UserForm formData={formData} setFormData={setFormData} />
          </Modal>
        )}

        {/* Edit User Modal */}
        {editingUser && (
          <Modal
            title="Edit User"
            onClose={() => {
              setEditingUser(null);
              setFormData({ name: '', email: '', password: '', role: 'JPN', state: '' });
            }}
            onSubmit={handleEditUser}
          >
            <UserForm formData={formData} setFormData={setFormData} isEdit />
          </Modal>
        )}
      </div>
    </DashboardLayout>
  );
}

function UserForm({
  formData,
  setFormData,
  isEdit = false,
}: {
  formData: {
    name: string;
    email: string;
    password: string;
    role: 'KPM' | 'JPN';
    state: string;
  };
  setFormData: (data: any) => void;
  isEdit?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          placeholder="Enter user name"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="input-field"
          placeholder="Enter email address"
          required
        />
      </div>
      {!isEdit && (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-field"
            placeholder="Enter password"
            required
          />
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value as 'KPM' | 'JPN' })}
          className="input-field"
          required
        >
          <option value="JPN">JPN Administrator</option>
          <option value="KPM">HQ Administrator</option>
        </select>
      </div>
      {formData.role === 'JPN' && (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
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
      )}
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
