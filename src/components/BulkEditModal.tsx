import React, { useState, useEffect } from 'react';
import { X, ChevronDown, Tag, Building2, UserCircle, Globe } from 'lucide-react';
import { Customer } from '../types';

interface BulkEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updates: Partial<Customer>) => void;
  selectedCount: number;
  organizations: string[];
}

const BulkEditModal: React.FC<BulkEditModalProps> = ({ isOpen, onClose, onSave, selectedCount, organizations }) => {
  const [formData, setFormData] = useState<{
    organizationName?: string;
    assignee?: string;
    source?: string;
    tag?: string;
  }>({});

  useEffect(() => {
    if (isOpen) {
      setFormData({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updates: Partial<Customer> = {};
    
    if (formData.organizationName) updates.organization = { name: formData.organizationName, logo: '' };
    if (formData.assignee) updates.assignee = formData.assignee;
    if (formData.source) updates.source = formData.source;
    if (formData.tag) updates.tags = [formData.tag]; // Simple replacement for demo purposes

    onSave(updates);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="fixed inset-0 bg-gray-900/50 bg-opacity-30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative w-full md:w-[500px] bg-white dark:bg-gray-800 h-full shadow-2xl flex flex-col border-l border-gray-200 dark:border-gray-700 animate-slide-in-right transition-colors">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">Bulk Edit Customers</h2>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{selectedCount} customers selected</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <form id="bulk-edit-form" onSubmit={handleSubmit} className="px-6 py-8 space-y-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-4 rounded-lg">
                <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                    Changes will be applied to all <span className="font-bold">{selectedCount}</span> selected customers. Leave fields empty if you don't want to modify them.
                </p>
            </div>

            <div className="space-y-6">
              {/* Organization */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Building2 size={16} className="text-gray-400 dark:text-gray-500" />
                  Organization
                </label>
                <select 
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white"
                  value={formData.organizationName || ''}
                  onChange={(e) => setFormData({...formData, organizationName: e.target.value})}
                >
                  <option value="">No change</option>
                  {organizations.map(org => (
                    <option key={org} value={org}>{org}</option>
                  ))}
                </select>
              </div>

              {/* Assignee */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <UserCircle size={16} className="text-gray-400 dark:text-gray-500" />
                  Assignee
                </label>
                <select 
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white"
                  value={formData.assignee || ''}
                  onChange={(e) => setFormData({...formData, assignee: e.target.value})}
                >
                  <option value="">No change</option>
                  <option value="Fikri Studio">Fikri Studio</option>
                  <option value="Bagus Fikri">Bagus Fikri</option>
                  <option value="Unassigned">Unassigned</option>
                </select>
              </div>

              {/* Source */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Globe size={16} className="text-gray-400 dark:text-gray-500" />
                  Source
                </label>
                <select 
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white"
                  value={formData.source || ''}
                  onChange={(e) => setFormData({...formData, source: e.target.value})}
                >
                  <option value="">No change</option>
                  <option value="Email">Email</option>
                  <option value="Contact us form">Contact us form</option>
                  <option value="Phone">Phone</option>
                  <option value="Twitter">Twitter</option>
                </select>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Tag size={16} className="text-gray-400 dark:text-gray-500" />
                  Set Tag
                </label>
                <select 
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white"
                  value={formData.tag || ''}
                  onChange={(e) => setFormData({...formData, tag: e.target.value})}
                >
                  <option value="">No change</option>
                  <option value="Slow response">Slow response</option>
                  <option value="Fast Response">Fast Response</option>
                  <option value="No response">No response</option>
                  <option value="New">New</option>
                </select>
              </div>
            </div>
          </form>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-end gap-3">
          <button 
            type="button" 
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
          >
            Cancel
          </button>
          <button 
            type="submit"
            form="bulk-edit-form"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-all"
          >
            Update {selectedCount} Customers
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkEditModal;