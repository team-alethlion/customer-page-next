import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from './constants';
import { ArrowLeft, Search, Filter, Activity, Phone, Mail, UserPlus, FileText, ChevronDown, Calendar, CheckCircle, RotateCw } from 'lucide-react';
import { fetchCustomerByIdAction } from './actions/customer';
import { Customer, Activity as ActivityType } from './types';
import Avatar from './components/ui/Avatar';

const CustomerActivityPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');

  useEffect(() => {
    const loadCustomer = async () => {
      if (id) {
        setLoading(true);
        const data = await fetchCustomerByIdAction(id);
        setCustomer(data || null);
        setLoading(false);
      }
    };
    loadCustomer();
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-screen bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Not Found</h2>
        <button onClick={() => navigate('/')} className="text-indigo-600 hover:text-indigo-800 font-medium">
          Back to Dashboard
        </button>
      </div>
    );
  }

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
      case 'call': return 'bg-green-100 text-green-600 ring-green-50';
      case 'email': return 'bg-blue-100 text-blue-600 ring-blue-50';
      case 'added_contact': return 'bg-purple-100 text-purple-600 ring-purple-50';
      case 'created_by': return 'bg-gray-100 text-gray-600 ring-gray-50';
      case 'ticket_update': return 'bg-orange-100 text-orange-600 ring-orange-50';
      default: return 'bg-indigo-100 text-indigo-600 ring-indigo-50';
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
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/customer/${customer.id}`)}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-gray-900">Activity History</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 hidden sm:flex">
                <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/')}>Customer</span>
                <span>/</span>
                <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate(`/customer/${customer.id}`)}>{customer.name}</span>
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
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
             <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:flex-1">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                   <input 
                      type="text" 
                      placeholder="Search activity description..." 
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                   />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                   <div className="relative group w-full md:w-auto">
                       <button className="flex items-center justify-between md:justify-start w-full md:w-auto gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                           <div className="flex items-center gap-2">
                               <Filter size={16} />
                               <span>Type: {typeFilter === 'All' ? 'All Activities' : getTypeLabel(typeFilter)}</span>
                           </div>
                           <ChevronDown size={14} />
                       </button>
                       <div className="absolute right-0 top-full mt-1 w-full md:w-48 bg-white border border-gray-200 rounded-lg shadow-lg hidden group-hover:block z-20">
                          {['All', 'added_contact', 'call', 'email', 'created_by', 'ticket_update'].map(type => (
                              <button 
                                key={type}
                                onClick={() => setTypeFilter(type)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                              >
                                {type === 'All' ? 'All Activities' : getTypeLabel(type)}
                              </button>
                          ))}
                       </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-8 min-h-[400px]">
             {filteredActivities.length > 0 ? (
                <div className="relative border-l-2 border-gray-100 ml-4 space-y-10">
                   {filteredActivities.map((activity, index) => (
                      <div key={activity.id} className="relative pl-8 group">
                         {/* Timeline Dot with Icon */}
                         <div className={`absolute -left-[17px] top-0 w-9 h-9 rounded-full border-4 border-white shadow-sm flex items-center justify-center transition-transform group-hover:scale-110 ${getActivityColor(activity.type)}`}>
                            {getActivityIcon(activity.type)}
                         </div>

                         <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div>
                               <p className="text-gray-900 font-medium text-base">{activity.description}</p>
                               <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                                  <span>{activity.user || 'System'}</span>
                                  <span>•</span>
                                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs font-medium text-gray-600 uppercase tracking-wide">
                                    {getTypeLabel(activity.type)}
                                  </span>
                               </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-gray-400 whitespace-nowrap bg-gray-50 px-2 py-1 rounded w-fit">
                               <Calendar size={14} />
                               {activity.timestamp}
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
             ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                   <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <Activity size={32} className="text-gray-300" />
                   </div>
                   <h3 className="text-lg font-medium text-gray-900">No activities found</h3>
                   <p className="text-gray-500 mt-1">Try adjusting your filters or search terms.</p>
                   <button 
                     onClick={() => { setSearch(''); setTypeFilter('All'); }}
                     className="mt-4 text-indigo-600 font-medium hover:text-indigo-800 text-sm"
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

export default CustomerActivityPage;