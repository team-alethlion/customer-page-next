import React from 'react';
import { Building2, Users, Ticket, ArrowRight } from 'lucide-react';
import { fetchOrganizationSummariesAction } from '../actions/customer';
import Avatar from './ui/Avatar';

const OrganizationView: React.FC = () => {
  const summaries = fetchOrganizationSummariesAction();

  return (
    <div className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900 p-8 transition-colors">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {summaries.map((org) => (
          <div key={org.name} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all p-6 flex flex-col">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <Avatar src={org.customers[0]?.organization.logo} name={org.name} size="lg" shape="square" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{org.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Corporate Account</p>
                </div>
              </div>
              <Building2 size={20} className="text-gray-300 dark:text-gray-600" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                  <Users size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Members</span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{org.customerCount}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                  <Ticket size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Tickets</span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{org.totalTickets}</p>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
              <div className="flex -space-x-2">
                {org.customers.slice(0, 3).map((c, i) => (
                  <Avatar 
                    key={c.id} 
                    src={c.avatar} 
                    name={c.name} 
                    size="sm" 
                    className="border-2 border-white dark:border-gray-800 ring-0" 
                  />
                ))}
                {org.customerCount > 3 && (
                  <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-[10px] font-bold text-gray-500 dark:text-gray-300 z-10">
                    +{org.customerCount - 3}
                  </div>
                )}
              </div>
              <button 
                onClick={() => alert(`View all ${org.customerCount} members of ${org.name}`)}
                className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 text-sm font-semibold flex items-center gap-1"
              >
                View Members
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganizationView;