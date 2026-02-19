"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Search, Filter, Activity, Phone, Mail, UserPlus, FileText, ChevronDown, Calendar, CheckCircle, RotateCw } from 'lucide-react';
import { Customer } from '@/types';
import Avatar from '@/components/ui/Avatar';

interface CustomerActivityClientProps {
  customer: Customer;
}

const CustomerActivityClient: React.FC<CustomerActivityClientProps> = ({ customer }) => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false); // Helper state for filter dropdown

  const filteredActivities = customer.activities.filter(activity => {
    const matchesSearch = activity.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || activity.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return <Phone size={16} />;
      case 'email': return <Mail size={16} />;
      case 'added_contact': return <UserPlus size={16} />;
      case 'created_by': return <FileText size={16} />;
      case 'ticket_update': return <RotateCw size={16} />;
      default: return <Activity size={16} />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'call': return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 ring-green-50 dark:ring-green-900/50';
      case 'email': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 ring-blue-50 dark:ring-blue-900/50';
      case 'added_contact': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 ring-purple-50 dark:ring-purple-900/50';
      case 'created_by': return 'bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 ring-gray-50 dark:ring-gray-700/30';
      case 'ticket_update': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 ring-orange-50 dark:ring-orange-900/50';
      default: return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 ring-indigo-50 dark:ring-indigo-900/50';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'added_contact': return 'Added Contact';
      case 'created_by': return 'Creation';
      case 'call': return 'Call Log';
      case 'email': return 'Email';
      case 'ticket_update': return 'Ticket Update';
      default: return type;
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-10 transition-colors">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push(`/customer/${customer.id}`)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Activity History</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hidden sm:flex">
                <span className="cursor-pointer hover:text-gray-900 dark:hover:text-white" onClick={() => router.push('/')}>Customer</span>
                <span>/</span>
                <span className="cursor-pointer hover:text-gray-900 dark:hover:text-white" onClick={() => router.push(`/customer/${customer.id}`)}>{customer.name}</span>
                <span>/</span>
                <span>Activity</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 transition-colors">
             <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:flex-1">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                   <input 
                      type="text" 
                      placeholder="Search activity description..." 
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                   />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                   <div className="relative w-full md:w-auto">
                       <button
                         onClick={() => setIsFilterOpen(!isFilterOpen)}
                         className="flex items-center justify-between md:justify-start w-full md:w-auto gap-2 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 bg-white dark:bg-gray-800"
                       >
                           <div className="flex items-center gap-2">
                               <Filter size={16} />
                               <span>Type: {typeFilter === 'All' ? 'All Activities' : getTypeLabel(typeFilter)}</span>
                           </div>
                           <ChevronDown size={14} />
                       </button>
                       {isFilterOpen && (
                         <div className="absolute right-0 top-full mt-1 w-full md:w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                            {['All', 'added_contact', 'call', 'email', 'created_by', 'ticket_update'].map(type => (
                                <button
                                  key={type}
                                  onClick={() => {
                                    setTypeFilter(type);
                                    setIsFilterOpen(false);
                                  }}
                                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg"
                                >
                                  {type === 'All' ? 'All Activities' : getTypeLabel(type)}
                                </button>
                            ))}
                         </div>
                       )}
                   </div>
                </div>
             </div>
          </div>

          {/* Timeline */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 md:p-8 min-h-[400px] transition-colors">
             {filteredActivities.length > 0 ? (
                <div className="relative border-l-2 border-gray-100 dark:border-gray-700 ml-4 space-y-10">
                   {filteredActivities.map((activity, index) => (
                      <div key={activity.id} className="relative pl-8 group">
                         {/* Timeline Dot with Icon */}
                         <div className={`absolute -left-[17px] top-0 w-9 h-9 rounded-full border-4 border-white dark:border-gray-800 shadow-sm flex items-center justify-center transition-transform group-hover:scale-110 ${getActivityColor(activity.type)}`}>
                            {getActivityIcon(activity.type)}
                         </div>

                         <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div>
                               <p className="text-gray-900 dark:text-white font-medium text-base">{activity.description}</p>
                               <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                  <span>{activity.user || 'System'}</span>
                                  <span>•</span>
                                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wide">
                                    {getTypeLabel(activity.type)}
                                  </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-gray-400 whitespace-nowrap bg-gray-50 dark:bg-gray-700/50 px-2 py-1 rounded w-fit">
                               <Calendar size={14} />
                               {activity.timestamp}
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
             ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                   <div className="w-16 h-16 bg-gray-50 dark:bg-gray-700/50 rounded-full flex items-center justify-center mb-4">
                      <Activity size={32} className="text-gray-300 dark:text-gray-500" />
                   </div>
                   <h3 className="text-lg font-medium text-gray-900 dark:text-white">No activities found</h3>
                   <p className="text-gray-500 dark:text-gray-400 mt-1">Try adjusting your filters or search terms.</p>
                   <button 
                     onClick={() => { setSearch(''); setTypeFilter('All'); }}
                     className="mt-4 text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-800 dark:hover:text-indigo-300 text-sm"
                   >
                     Clear filters
                   </button>
                </div>
             )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerActivityClient;
