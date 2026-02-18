import React from 'react';
import { Customer } from '../types';
import { X, ExternalLink, HelpCircle, MoreHorizontal, MessageCircle, ChevronDown, CheckCircle2, Clock } from 'lucide-react';

interface CustomerPreviewProps {
  customer: Customer | null;
  onClose: () => void;
}

const CustomerPreview: React.FC<CustomerPreviewProps> = ({ customer, onClose }) => {
  if (!customer) return null;

  return (
    <div className="w-[600px] bg-white h-full shadow-2xl flex flex-col border-l border-gray-200 transform transition-transform duration-300 ease-in-out">
      
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">Customer Preview</span>
            <div className="flex items-center gap-1 bg-gray-100 rounded px-1.5 py-0.5">
                <button className="p-0.5 hover:bg-gray-200 rounded"><ChevronDown size={14} className="rotate-180" /></button>
                <button className="p-0.5 hover:bg-gray-200 rounded"><ChevronDown size={14} /></button>
            </div>
            <span className="text-xs text-gray-500 ml-2">4 of 342</span>
        </div>
        <div className="flex items-center gap-3">
             <button className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded hover:bg-gray-50 text-gray-700">
                View Full Details
             </button>
             <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
             </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="px-6 py-6">
           <div className="flex gap-4">
              <img src={customer.avatar} alt={customer.name} className="w-16 h-16 rounded-md object-cover" />
              <div>
                 <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-gray-900">{customer.name}</h2>
                    <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold uppercase rounded-full border border-green-100 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        Fikri Studio
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock size={10} />
                        Fikri Studio • 5 days ago
                    </span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-4 h-4 grid grid-cols-2 gap-px">
                        <div className="bg-red-500 w-full h-full"></div>
                        <div className="bg-green-500 w-full h-full"></div>
                        <div className="bg-blue-500 w-full h-full"></div>
                        <div className="bg-yellow-500 w-full h-full"></div>
                    </div>
                    {customer.organization.name}
                 </div>
              </div>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 divide-x divide-gray-100 border-y border-gray-100">
            <div className="p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TICKETS</p>
                <p className="text-lg font-semibold text-gray-900">{customer.totalTickets}</p>
            </div>
            <div className="p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">OVERDUE TICKET</p>
                <p className="text-lg font-semibold text-gray-900">{customer.overdueTickets}</p>
            </div>
             <div className="p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">AVG. RESPONSE TIME</p>
                <div className="flex items-baseline gap-2">
                    <p className="text-lg font-semibold text-gray-900">{customer.avgResponseTime}</p>
                    <span className="text-[10px] text-green-600 bg-green-50 px-1 rounded">2% Faster</span>
                </div>
            </div>
             <div className="p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TOTAL RESPONSE TIME</p>
                <p className="text-lg font-semibold text-gray-900">{customer.totalResponseTime}</p>
            </div>
        </div>

        {/* Customer Details */}
        <div className="px-6 py-6 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Customer Details</h3>
            
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-500">Source</span>
                    <span className="text-gray-900 font-medium">{customer.source}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">Respon Time</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600 border border-red-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                        Slow respone
                    </span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Phone Number</span>
                    <span className="text-blue-500 hover:underline cursor-pointer">{customer.phone}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500">Location</span>
                    <div className="flex items-center gap-2">
                         <div className="w-3 h-3 grid grid-cols-2 gap-px">
                            <div className="bg-red-500 w-full h-full"></div>
                            <div className="bg-green-500 w-full h-full"></div>
                            <div className="bg-blue-500 w-full h-full"></div>
                            <div className="bg-yellow-500 w-full h-full"></div>
                         </div>
                        <span className="text-gray-900 font-medium">{customer.organization.name}</span>
                    </div>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Email</span>
                    <div className="text-right">
                        <p className="text-blue-500 hover:underline cursor-pointer">{customer.email}</p>
                        {customer.secondaryEmail && <p className="text-blue-500 hover:underline cursor-pointer">{customer.secondaryEmail}</p>}
                    </div>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500">Description</span>
                    <span className="text-gray-400 cursor-pointer hover:text-gray-600">Add Description</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Location</span>
                    <span className="text-gray-900 font-medium">{customer.location}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500">Assignee</span>
                     <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-indigo-900 text-white flex items-center justify-center font-bold text-[8px]">
                            FIK
                        </div>
                        <span className="text-gray-900 font-medium">{customer.assignee}</span>
                    </div>
                </div>

                 <div className="flex justify-between">
                    <span className="text-gray-500">Language Spoken</span>
                    <span className="text-gray-900 font-medium">{customer.language}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">First Contact</span>
                    <span className="text-gray-900 font-medium">March 17, 2023</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Timezone</span>
                    <span className="text-gray-900 font-medium">{customer.timezone}</span>
                </div>
            </div>
        </div>

        {/* Ticket Active */}
        <div className="px-6 py-6 border-b border-gray-200">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Ticket Active</h3>
                <button className="text-xs text-gray-500 hover:text-gray-900 font-medium">View More Ticket</button>
             </div>

             <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">#TC-196</span>
                        <span className="text-sm font-medium text-gray-700">Defective Item Received</span>
                    </div>
                    <span className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">Open</span>
                </div>
                
                <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
                    <div>
                         <p className="text-[10px] text-gray-500 mb-1">Ticket Type</p>
                         <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                            <HelpCircle size={12} className="text-gray-400" />
                            Question
                         </div>
                    </div>
                     <div>
                         <p className="text-[10px] text-gray-500 mb-1">Priority</p>
                         <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                             <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                            Medium
                         </div>
                    </div>
                     <div>
                         <p className="text-[10px] text-gray-500 mb-1">Assigned to</p>
                         <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                             <div className="w-4 h-4 rounded-full bg-indigo-900 text-white flex items-center justify-center font-bold text-[6px]">
                                FIK
                             </div>
                            Bagus Fikri
                         </div>
                    </div>
                     <div>
                         <p className="text-[10px] text-gray-500 mb-1">Request Date</p>
                         <p className="text-xs font-medium text-gray-700">01/08/2023, 09:00AM</p>
                    </div>
                </div>
             </div>
        </div>

        {/* Activity */}
        <div className="px-6 py-6 pb-12">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Activity</h3>
                <button className="text-xs text-gray-500 hover:text-gray-900 font-medium">View More Activity</button>
             </div>

             <div className="relative border-l border-gray-200 ml-3 space-y-6">
                 {/* Item 1 */}
                 <div className="relative pl-6">
                    <div className="absolute -left-2 top-0 bg-white p-0.5">
                        <div className="w-3 h-3 rounded-full bg-green-500 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="text-sm">
                        <p className="text-gray-900 font-medium"><span className="font-bold">Santi Cazorla</span> was added to contacts</p>
                        <p className="text-xs text-gray-500 mt-1">11:12 AM - May 17, 2023</p>
                    </div>
                 </div>

                 {/* Item 2 */}
                  <div className="relative pl-6">
                    <div className="absolute -left-2 top-0 bg-white p-0.5">
                        <div className="w-3 h-3 rounded-full bg-gray-300 flex items-center justify-center">
                             <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="text-sm">
                         <p className="text-gray-900 font-medium"><span className="font-bold">Santi Cazorla</span> was created by Fikri Studio</p>
                        <p className="text-xs text-gray-500 mt-1">11:12 AM - May 17, 2023</p>
                    </div>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPreview;