import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Clock, User, Tag, Calendar, Save, RotateCw } from 'lucide-react';
import { Ticket, Customer } from '../../types';
import Avatar from '../ui/Avatar';

interface TicketPreviewProps {
  ticket: Ticket | null;
  customer: Customer;
  onClose: () => void;
  onUpdate: (ticketId: string, updates: Partial<Ticket>) => void;
}

const TicketPreview: React.FC<TicketPreviewProps> = ({ ticket, customer, onClose, onUpdate }) => {
  // Description State
  const [description, setDescription] = useState('');
  const [isEditingDesc, setIsEditingDesc] = useState(false);

  // Metadata State (Buffered)
  const [formData, setFormData] = useState({
    status: 'Open',
    priority: 'Medium',
    type: 'Question',
    assignedTo: ''
  });

  // Track if metadata has changed to enable/disable save button visually
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (ticket) {
      setDescription(ticket.description || '');
      setIsEditingDesc(false);
      setFormData({
        status: ticket.status,
        priority: ticket.priority,
        type: ticket.type,
        assignedTo: ticket.assignedTo
      });
      setHasChanges(false);
    }
  }, [ticket]);

  // Check for changes whenever formData or ticket updates
  useEffect(() => {
    if (ticket) {
        const isChanged = 
            formData.status !== ticket.status ||
            formData.priority !== ticket.priority ||
            formData.type !== ticket.type ||
            formData.assignedTo !== ticket.assignedTo;
        setHasChanges(isChanged);
    }
  }, [formData, ticket]);

  if (!ticket) return null;

  const handleMetadataChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveChanges = () => {
    if (ticket) {
      onUpdate(ticket.id, {
        status: formData.status as any,
        priority: formData.priority as any,
        type: formData.type as any,
        assignedTo: formData.assignedTo
      });
    }
  };

  const handleDescriptionSave = () => {
    onUpdate(ticket.id, { description });
    setIsEditingDesc(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border-blue-100 dark:border-blue-800';
      case 'Closed': return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 border-gray-100 dark:border-gray-600';
      case 'Pending': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/30 border-yellow-100 dark:border-yellow-800';
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50';
    }
  };

  return (
    <div 
      className="w-full md:w-[600px] bg-white dark:bg-gray-800 h-full shadow-2xl flex flex-col border-l border-gray-200 dark:border-gray-700 transition-colors"
      role="dialog"
      aria-label={`Manage Ticket ${ticket.id}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {ticket.id}
          </span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${getStatusColor(ticket.status)}`}>
            {ticket.status}
          </span>
        </div>
        <button 
          onClick={onClose} 
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Title Area */}
        <div className="px-6 py-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-tight mb-2">{ticket.title}</h2>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>Requested by</span>
            <div className="flex items-center gap-1.5 font-medium text-gray-900 dark:text-white">
              <Avatar name={customer.name} src={customer.avatar} size="xs" />
              {customer.name}
            </div>
            <span>on {ticket.requestDate}</span>
          </div>
        </div>

        {/* Controls Grid */}
        <div className="px-6 py-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-gray-100 dark:border-gray-700">
          {/* Status */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <CheckCircle size={14} /> Status
            </label>
            <select 
              value={formData.status} 
              onChange={(e) => handleMetadataChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="Open">Open</option>
              <option value="Pending">Pending</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          {/* Priority */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <AlertCircle size={14} /> Priority
            </label>
            <select 
              value={formData.priority} 
              onChange={(e) => handleMetadataChange('priority', e.target.value)}
              className={`w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Type */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <Tag size={14} /> Type
            </label>
            <select 
              value={formData.type} 
              onChange={(e) => handleMetadataChange('type', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="Question">Question</option>
              <option value="Bug">Bug</option>
              <option value="Feature">Feature</option>
            </select>
          </div>

          {/* Assignee */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <User size={14} /> Assignee
            </label>
            <select 
              value={formData.assignedTo} 
              onChange={(e) => handleMetadataChange('assignedTo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="Fikri Studio">Fikri Studio</option>
              <option value="Bagus Fikri">Bagus Fikri</option>
              <option value="Unassigned">Unassigned</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Description</h3>
            {!isEditingDesc && (
              <button 
                onClick={() => setIsEditingDesc(true)}
                className="text-xs text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium hover:underline"
              >
                Edit
              </button>
            )}
          </div>
          
          {isEditingDesc ? (
            <div className="space-y-3">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[150px] bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                placeholder="Add a detailed description for this ticket..."
                autoFocus
              />
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => { setIsEditingDesc(false); setDescription(ticket.description || ''); }}
                  className="px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-gray-300 dark:border-gray-600"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDescriptionSave}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded flex items-center gap-1.5"
                >
                  <Save size={14} /> Save Description
                </button>
              </div>
            </div>
          ) : (
            <div 
              className="prose prose-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg border border-gray-100 dark:border-gray-700/50 cursor-pointer hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors"
              onClick={() => setIsEditingDesc(true)}
            >
              {ticket.description ? (
                <p className="whitespace-pre-wrap">{ticket.description}</p>
              ) : (
                <p className="text-gray-400 dark:text-gray-500 italic">No description provided. Click to add one.</p>
              )}
            </div>
          )}
        </div>

        {/* Activity / Metadata Placeholder */}
        <div className="px-6 py-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Internal Info</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4 text-sm text-gray-500 dark:text-gray-400">
              <Calendar size={16} className="mt-0.5 text-gray-400 dark:text-gray-500" />
              <div>
                  <p>Created on <span className="font-medium text-gray-900 dark:text-white">{ticket.requestDate}</span></p>
                  <p className="mt-1 text-xs">SLA Target: <span className="text-orange-600 dark:text-orange-400 font-medium">24 Hours</span></p>
              </div>
            </div>

            {ticket.lastUpdated && (
              <div className="flex items-start gap-4 text-sm text-gray-500 dark:text-gray-400">
                <RotateCw size={16} className="mt-0.5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p>Last updated on <span className="font-medium text-gray-900 dark:text-white">{ticket.lastUpdated}</span></p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center flex-shrink-0">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {hasChanges ? 'Unsaved changes' : 'All changes saved'}
        </span>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
          >
            Close
          </button>
          <button
            onClick={handleSaveChanges}
            disabled={!hasChanges}
            className={`flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white rounded-lg shadow-sm transition-all
              ${hasChanges 
                ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200 dark:shadow-none' 
                : 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'}
            `}
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketPreview;