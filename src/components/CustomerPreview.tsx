import React, { useEffect, useRef, useState } from 'react';
import { Customer } from '../types';
import { X, HelpCircle, ChevronDown, Clock, Save } from 'lucide-react';
import Avatar from './ui/Avatar';
import { useRouter } from 'next/navigation';

interface CustomerPreviewProps {
  customer: Customer | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onUpdate?: (id: string, updates: Partial<Customer>) => void;
  currentIndex: number;
  totalCount: number;
}

const CustomerPreview: React.FC<CustomerPreviewProps> = ({ 
  customer, 
  onClose, 
  onNavigate, 
  onUpdate,
  currentIndex, 
  totalCount 
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (customer) {
      closeButtonRef.current?.focus();
      setDescription(customer.description || '');
    }
  }, [customer?.id]);

  if (!customer) return null;

  const handleCall = () => {
    window.open(`tel:${customer.phone}`, '_self');
  };

  const handleEmail = () => {
    window.open(`mailto:${customer.email}`, '_self');
  };

  const handleSaveDescription = () => {
    if (onUpdate) {
      onUpdate(customer.id, { description });
    }
    setIsEditingDesc(false);
  };

  const getPriorityColor = (priority: string) => {
     switch (priority) {
      case 'High': return 'bg-red-400';
      case 'Medium': return 'bg-yellow-400';
      case 'Low': return 'bg-green-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div 
      role="dialog"
      aria-modal="false"
      aria-label={`Customer details for ${customer.name}`}
      className="w-full md:w-[600px] bg-white dark:bg-gray-800 h-full shadow-2xl flex flex-col border-l border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out"
    >
      
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900 dark:text-white" id="preview-title">Customer Preview</span>
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded px-1.5 py-0.5 ml-2" role="group" aria-label="Customer navigation">
                <button 
                  onClick={() => onNavigate('prev')}
                  disabled={currentIndex <= 1}
                  aria-label="Previous customer"
                  className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <ChevronDown size={14} className="rotate-180" aria-hidden="true" />
                </button>
                <button 
                  onClick={() => onNavigate('next')}
                  disabled={currentIndex >= totalCount}
                  aria-label="Next customer"
                  className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-2" aria-live="polite">{currentIndex} of {totalCount}</span>
        </div>
        <div className="flex items-center gap-3">
             <button 
              onClick={() => router.push(`/customer/${customer.id}`)}
              className="hidden sm:block px-3 py-1.5 text-xs font-medium border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
                View Full Details
             </button>
             <button 
              ref={closeButtonRef}
              onClick={onClose} 
              aria-label="Close customer preview"
              className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
                <X size={20} aria-hidden="true" />
             </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="px-6 py-6">
           <div className="flex gap-4">
              <Avatar src={customer.avatar} name={customer.name} size="lg" shape="square" />
              <div>
                 <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                    <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase rounded-full border border-green-100 dark:border-green-800 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full" aria-hidden="true"></span>
                        {customer.assignee}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Clock size={10} aria-hidden="true" />
                        Updated {customer.latestUpdate}
                    </span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Avatar src={customer.organization.logo} name={customer.organization.name} size="xs" shape="square" />
                    {customer.organization.name}
                 </div>
              </div>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-gray-100 dark:divide-gray-700 border-y border-gray-100 dark:border-gray-700" role="list">
            <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">TICKETS</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{customer.totalTickets}</p>
            </div>
            <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">OVERDUE TICKET</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100 text-red-500 dark:text-red-400">{customer.overdueTickets}</p>
            </div>
             <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">AVG. RESPONSE</p>
                <div className="flex items-baseline gap-2">
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{customer.avgResponseTime}</p>
                </div>
            </div>
             <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">TOTAL TIME</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{customer.totalResponseTime}</p>
            </div>
        </div>

        {/* Customer Details */}
        <div className="px-6 py-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Customer Details</h3>
            
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between">
                    <dt className="text-gray-500 dark:text-gray-400">Source</dt>
                    <dd className="text-gray-900 dark:text-gray-200 font-medium">{customer.source}</dd>
                </div>
                 <div className="flex justify-between">
                    <dt className="text-gray-500 dark:text-gray-400">Status</dt>
                    <dd>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                        {customer.tags[0] || 'Standard'}
                      </span>
                    </dd>
                </div>

                <div className="flex justify-between">
                    <dt className="text-gray-500 dark:text-gray-400">Phone Number</dt>
                    <dd>
                      <button 
                        onClick={handleCall} 
                        aria-label={`Call ${customer.phone}`}
                        className="text-blue-500 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      >
                        {customer.phone}
                      </button>
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-gray-500 dark:text-gray-400">Location</dt>
                    <dd className="text-gray-900 dark:text-gray-200 font-medium">{customer.location}</dd>
                </div>

                <div className="flex justify-between">
                    <dt className="text-gray-500 dark:text-gray-400">Email</dt>
                    <dd>
                      <button 
                        onClick={handleEmail} 
                        aria-label={`Email ${customer.email}`}
                        className="text-blue-500 hover:underline text-right truncate max-w-[150px] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      >
                          {customer.email}
                      </button>
                    </dd>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2 mt-2">
                    <dt className="text-gray-500 dark:text-gray-400">Description</dt>
                    <dd>
                      {isEditingDesc ? (
                        <div className="space-y-2">
                          <textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            rows={3}
                            placeholder="Add a description for this customer..."
                          />
                          <div className="flex justify-end gap-2">
                            <button 
                              onClick={() => { setIsEditingDesc(false); setDescription(customer.description || ''); }}
                              className="text-xs px-2 py-1 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                            >
                              Cancel
                            </button>
                            <button 
                              onClick={handleSaveDescription}
                              className="text-xs px-2 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 flex items-center gap-1"
                            >
                              <Save size={12} /> Save
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="group relative">
                           {customer.description ? (
                              <p className="text-gray-900 dark:text-gray-200 text-sm">{customer.description}</p>
                           ) : (
                              <p className="text-gray-400 text-sm italic">No description added.</p>
                           )}
                           <button 
                            onClick={() => setIsEditingDesc(true)} 
                            className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs mt-1 hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded flex items-center gap-1"
                           >
                            {customer.description ? 'Edit Description' : 'Add Description'}
                           </button>
                        </div>
                      )}
                    </dd>
                </div>
            </dl>
        </div>

        {/* Ticket Active */}
        <section className="px-6 py-6 border-b border-gray-200 dark:border-gray-700" aria-labelledby="active-tickets-heading">
             <div className="flex items-center justify-between mb-4">
                <h3 id="active-tickets-heading" className="text-sm font-semibold text-gray-900 dark:text-white">Ticket Active</h3>
                <button onClick={() => router.push(`/customer/${customer.id}/tickets`)} className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">View More Tickets</button>
             </div>

             {customer.tickets.length > 0 ? (
               <div className="space-y-3">
                 {customer.tickets.slice(0, 2).map(ticket => (
                    <div 
                      key={ticket.id}
                      role="button"
                      tabIndex={0}
                      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:border-blue-300 dark:hover:border-blue-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      onClick={() => router.push(`/customer/${customer.id}/tickets`)}
                    >
                      <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 dark:text-white">#{ticket.id}</span>
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate max-w-[200px]">{ticket.title}</span>
                          </div>
                          <span className={`text-white text-[10px] px-2 py-0.5 rounded-full font-medium ${ticket.status === 'Open' ? 'bg-blue-500' : 'bg-gray-500'}`}>
                            {ticket.status}
                          </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                          <div>
                              <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">Ticket Type</p>
                              <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                                  <HelpCircle size={12} className="text-gray-400" aria-hidden="true" />
                                  {ticket.type}
                              </div>
                          </div>
                          <div>
                              <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">Priority</p>
                              <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                                  <span className={`w-1.5 h-1.5 rounded-full ${getPriorityColor(ticket.priority)}`} aria-hidden="true"></span>
                                  {ticket.priority}
                              </div>
                          </div>
                      </div>
                    </div>
                 ))}
               </div>
             ) : (
               <div className="text-center py-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-dashed border-gray-200 dark:border-gray-700 text-sm text-gray-400 italic">
                 No active tickets
               </div>
             )}
        </section>

        {/* Activity */}
        <section className="px-6 py-6 pb-12" aria-labelledby="activity-heading">
             <div className="flex items-center justify-between mb-4">
                <h3 id="activity-heading" className="text-sm font-semibold text-gray-900 dark:text-white">Activity</h3>
                <button onClick={() => router.push(`/customer/${customer.id}/activity`)} className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">View More Activity</button>
             </div>

             {customer.activities.length > 0 ? (
               <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3 space-y-6">
                 {customer.activities.slice(0, 3).map((activity) => (
                    <div key={activity.id} className="relative pl-6">
                        <div className="absolute -left-2 top-0 bg-white dark:bg-gray-800 p-0.5">
                            <div className="w-3 h-3 rounded-full bg-green-500 flex items-center justify-center">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="text-sm">
                            <p className="text-gray-900 dark:text-gray-200 font-medium">{activity.description}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.timestamp}</p>
                        </div>
                    </div>
                 ))}
               </div>
             ) : (
                <div className="text-center py-4 text-gray-400 text-sm italic">
                  No recent activity
                </div>
             )}
        </section>
      </div>

      <div className="sm:hidden px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-center">
         <button 
          onClick={() => router.push(`/customer/${customer.id}`)}
          className="w-full px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-white"
         >
            View Full Profile
         </button>
      </div>
    </div>
  );
};

export default CustomerPreview;