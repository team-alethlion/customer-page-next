import React, { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { Customer } from '../types';
import ImageUpload from './ui/ImageUpload';

interface AddCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customer: Partial<Customer>) => void;
}

const AddCustomerModal: React.FC<AddCustomerModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organizationName: '',
    avatar: null as string | null,
    orgLogo: null as string | null,
  });

  // Reset form when opening
  useEffect(() => {
    if (isOpen) {
      setFormData({ 
        name: '', 
        email: '', 
        phone: '', 
        organizationName: '',
        avatar: null,
        orgLogo: null
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      avatar: formData.avatar || undefined,
      organization: { 
        name: formData.organizationName, 
        logo: formData.orgLogo || '' 
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-900/50 bg-opacity-30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Side Panel Drawer */}
      <div className="relative w-full md:w-[600px] bg-white dark:bg-gray-800 h-full shadow-2xl flex flex-col border-l border-gray-200 dark:border-gray-700 animate-slide-in-right transition-colors">
        
        {/* Header - Matching Preview Style */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900 dark:text-white">Add New Customer</span>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors">
                <X size={20} />
             </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Form Content */}
          <form id="add-customer-form" onSubmit={handleSubmit} className="px-6 py-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Basic Information</h3>
              
              <ImageUpload 
                label="Profile Picture" 
                onImageChange={(val) => setFormData({...formData, avatar: val})} 
                placeholderName={formData.name}
              />

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Jane Doe"
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-700 dark:text-white focus:bg-white dark:focus:bg-gray-600 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="e.g. jane@company.com"
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-700 dark:text-white focus:bg-white dark:focus:bg-gray-600 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              
               <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="e.g. (555) 123-4567"
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-700 dark:text-white focus:bg-white dark:focus:bg-gray-600 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-gray-700 space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Company Details</h3>
              
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Organization Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Acme Inc."
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-700 dark:text-white focus:bg-white dark:focus:bg-gray-600 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.organizationName}
                  onChange={(e) => setFormData({...formData, organizationName: e.target.value})}
                />
              </div>

              <ImageUpload 
                label="Company Logo" 
                onImageChange={(val) => setFormData({...formData, orgLogo: val})} 
                placeholderName={formData.organizationName}
              />
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-gray-700 space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Settings</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-900 text-white flex items-center justify-center font-bold text-xs">
                    FIK
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900 dark:text-white">Assignee</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">Fikri Studio</p>
                  </div>
                </div>
                <button type="button" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-end gap-3">
          <button 
            type="button" 
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg shadow-sm transition-all"
          >
            Cancel
          </button>
          <button 
            type="submit"
            form="add-customer-form"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-sm transition-all flex items-center gap-2"
          >
            Create Customer
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCustomerModal;