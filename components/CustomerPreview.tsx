import React, { useEffect, useRef } from 'react';
import { Customer } from '../types';
import { X, HelpCircle, ChevronDown, Clock } from 'lucide-react';

interface CustomerPreviewProps {
  customer: Customer | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  currentIndex: number;
  totalCount: number;
}

const CustomerPreview: React.FC<CustomerPreviewProps> = ({ 
  customer, 
  onClose, 
  onNavigate, 
  currentIndex, 
  totalCount 
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (customer) {
      // Focus management: when preview opens or changes, focus the close button for keyboard users
      closeButtonRef.current?.focus();
    }
  }, [customer?.id]);

  if (!customer) return null;

  return (
    <div 
      role="dialog"
      aria-modal="false"
      aria-label={`Customer details for ${customer.name}`}
      className="w-[600px] bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 transform transition-transform duration-300 ease-in-out"
    >
      
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900" id="preview-title">Customer Preview</span>
            <div className="flex items-center gap-1 bg-gray-100 rounded px-1.5 py-0.5 ml-2" role="group" aria-label="Customer navigation">
                <button 
                  onClick={() => onNavigate('prev')}
                  disabled={currentIndex <= 1}
                  aria-label="Previous customer"
                  className="p-0.5 hover:bg-gray-200 rounded disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <ChevronDown size={14} className="rotate-180" aria-hidden="true" />
                </button>
                <button 
                  onClick={() => onNavigate('next')}
                  disabled={currentIndex >= totalCount}
                  aria-label="Next customer"
                  className="p-0.5 hover:bg-gray-200 rounded disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
            </div>
            <span className="text-xs text-gray-500 ml-2" aria-live="polite">{currentIndex} of {totalCount}</span>
        </div>
        <div className="flex items-center gap-3">
             <button 
              onClick={() => alert('Feature coming soon: Full details page')}
              className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded hover:bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
                View Full Details
             </button>
             <button 
              ref={closeButtonRef}
              onClick={onClose} 
              aria-label="Close customer preview"
              className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
                <X size={20} aria-hidden="true" />
             </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="px-6 py-6">
           <div className="flex gap-4">
              <img src={customer.avatar} alt="" className="w-16 h-16 rounded-md object-cover" />
              <div>
                 <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-gray-900">{customer.name}</h2>
                    <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold uppercase rounded-full border border-green-100 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full" aria-hidden="true"></span>
                        {customer.assignee}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock size={10} aria-hidden="true" />
                        Updated {customer.latestUpdate}
                    </span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-4 h-4 bg-gray-200 rounded flex items-center justify-center text-[8px] font-bold" aria-hidden="true">
                        {customer.organization.name.charAt(0)}
                    </div>
                    {customer.organization.name}
                 </div>
              </div>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 divide-x divide-gray-100 border-y border-gray-100" role="list">
            <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TICKETS</p>
                <p className="text-lg font-semibold text-gray-900">{customer.totalTickets}</p>
            </div>
            <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">OVERDUE TICKET</p>
                <p className="text-lg font-semibold text-gray-900 text-red-500">{customer.overdueTickets}</p>
            </div>
             <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">AVG. RESPONSE</p>
                <div className="flex items-baseline gap-2">
                    <p className="text-lg font-semibold text-gray-900">{customer.avgResponseTime}</p>
                </div>
            </div>
             <div className="p-4" role="listitem">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TOTAL TIME</p>
                <p className="text-lg font-semibold text-gray-900">{customer.totalResponseTime}</p>
            </div>
        </div>

        {/* Customer Details */}
        <div className="px-6 py-6 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Customer Details</h3>
            
            <dl className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between">
                    <dt className="text-gray-500">Source</dt>
                    <dd className="text-gray-900 font-medium">{customer.source}</dd>
                </div>
                 <div className="flex justify-between">
                    <dt className="text-gray-500">Status</dt>
                    <dd>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                        {customer.tags[0] || 'Standard'}
                      </span>
                    </dd>
                </div>

                <div className="flex justify-between">
                    <dt className="text-gray-500">Phone Number</dt>
                    <dd>
                      <button 
                        onClick={() => alert(`Calling ${customer.phone}...`)} 
                        aria-label={`Call ${customer.phone}`}
                        className="text-blue-500 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      >
                        {customer.phone}
                      </button>
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-gray-500">Location</dt>
                    <dd className="text-gray-900 font-medium">{customer.location}</dd>
                </div>

                <div className="flex justify-between">
                    <dt className="text-gray-500">Email</dt>
                    <dd>
                      <button 
                        onClick={() => alert(`Emailing ${customer.email}...`)} 
                        aria-label={`Email ${customer.email}`}
                        className="text-blue-500 hover:underline text-right truncate max-w-[150px] focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      >
                          {customer.email}
                      </button>
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-gray-500">Description</dt>
                    <dd>
                      <button onClick={() => alert('Opening editor...')} className="text-gray-400 hover:text-gray-600 text-xs italic focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">Add Description</button>
                    </dd>
                </div>
            </dl>
        </div>

        {/* Ticket Active */}
        <section className="px-6 py-6 border-b border-gray-200" aria-labelledby="active-tickets-heading">
             <div className="flex items-center justify-between mb-4">
                <h3 id="active-tickets-heading" className="text-sm font-semibold text-gray-900">Ticket Active</h3>
                <button onClick={() => alert('Redirecting to ticket list...')} className="text-xs text-gray-500 hover:text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">View More Tickets</button>
             </div>

             {customer.totalTickets > 0 ? (
               <div 
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') alert('Opening ticket TC-196...') }}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:border-blue-300 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  onClick={() => alert('Opening ticket TC-196...')}
                >
                  <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900">#TC-196</span>
                          <span className="text-sm font-medium text-gray-700">Defective Item Received</span>
                      </div>
                      <span className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">Open</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                      <div>
                           <p className="text-[10px] text-gray-500 mb-1">Ticket Type</p>
                           <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                              <HelpCircle size={12} className="text-gray-400" aria-hidden="true" />
                              Question
                           </div>
                      </div>
                       <div>
                           <p className="text-[10px] text-gray-500 mb-1">Priority</p>
                           <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                               <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" aria-hidden="true"></span>
                              Medium
                           </div>
                      </div>
                  </div>
               </div>
             ) : (
               <div className="text-center py-4 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-sm text-gray-400 italic">
                 No active tickets
               </div>
             )}
        </section>

        {/* Activity */}
        <section className="px-6 py-6 pb-12" aria-labelledby="activity-heading">
             <div className="flex items-center justify-between mb-4">
                <h3 id="activity-heading" className="text-sm font-semibold text-gray-900">Activity</h3>
                <button onClick={() => alert('Full activity log opening...')} className="text-xs text-gray-500 hover:text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">View More Activity</button>
             </div>

             <div className="relative border-l border-gray-200 ml-3 space-y-6">
                 <div className="relative pl-6">
                    <div className="absolute -left-2 top-0 bg-white p-0.5">
                        <div className="w-3 h-3 rounded-full bg-green-500 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="text-sm">
                        <p className="text-gray-900 font-medium"><span className="font-bold">{customer.name}</span> was added to contacts</p>
                        <p className="text-xs text-gray-500 mt-1">Recently</p>
                    </div>
                 </div>
             </div>
        </section>
      </div>
    </div>
  );
};

export default CustomerPreview;