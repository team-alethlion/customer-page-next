import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from './constants';
import { ArrowLeft, Search, Filter, Plus, Ticket as TicketIcon, AlertCircle, CheckCircle, Clock, ChevronDown } from 'lucide-react';
import { fetchCustomerByIdAction } from './actions/customer';
import { Customer, Ticket } from './types';
import Avatar from './components/ui/Avatar';

const CustomerTicketsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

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

  const filteredTickets = customer.tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(search.toLowerCase()) || 
                          ticket.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Closed': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/customer/${customer.id}`)}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-gray-900">Tickets</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/')}>Customer</span>
                <span>/</span>
                <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate(`/customer/${customer.id}`)}>{customer.name}</span>
                <span>/</span>
                <span>Tickets</span>
            </div>
          </div>
        </div>
        <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm">
          <Plus size={16} />
          Create Ticket
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Tickets</p>
                   <p className="text-2xl font-bold text-gray-900 mt-1">{customer.totalTickets}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <TicketIcon size={20} />
                </div>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Open</p>
                   <p className="text-2xl font-bold text-blue-600 mt-1">{customer.tickets.filter(t => t.status === 'Open').length}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <AlertCircle size={20} />
                </div>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pending</p>
                   <p className="text-2xl font-bold text-yellow-600 mt-1">{customer.tickets.filter(t => t.status === 'Pending').length}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                    <Clock size={20} />
                </div>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Closed</p>
                   <p className="text-2xl font-bold text-gray-600 mt-1">{customer.tickets.filter(t => t.status === 'Closed').length}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                    <CheckCircle size={20} />
                </div>
             </div>
          </div>

          {/* Filters & Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             
             {/* Toolbar */}
             <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                   <input 
                      type="text" 
                      placeholder="Search tickets by ID or title..." 
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                   />
                </div>
                <div className="flex items-center gap-2">
                   <div className="relative group">
                       <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                           <Filter size={16} />
                           <span>Status: {statusFilter}</span>
                           <ChevronDown size={14} />
                       </button>
                       <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg hidden group-hover:block z-20">
                          {['All', 'Open', 'Pending', 'Closed'].map(status => (
                              <button 
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                              >
                                {status}
                              </button>
                          ))}
                       </div>
                   </div>
                </div>
             </div>

             {/* Table */}
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                         <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ticket ID</th>
                         <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
                         <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                         <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
                         <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Created</th>
                         <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Assignee</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                      {filteredTickets.length > 0 ? (
                         filteredTickets.map(ticket => (
                            <tr key={ticket.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => alert(`Opening ticket ${ticket.id}`)}>
                               <td className="px-6 py-4">
                                  <span className="font-mono text-sm font-medium text-gray-900">{ticket.id}</span>
                               </td>
                               <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                     <span className="text-sm font-medium text-gray-900">{ticket.title}</span>
                                     <span className="text-xs text-gray-500">{ticket.type}</span>
                                  </div>
                               </td>
                               <td className="px-6 py-4">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(ticket.status)}`}>
                                     {ticket.status}
                                  </span>
                               </td>
                               <td className="px-6 py-4">
                                   <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                                      <div className={`w-1.5 h-1.5 rounded-full bg-current`}></div>
                                      {ticket.priority}
                                   </div>
                               </td>
                               <td className="px-6 py-4">
                                  <span className="text-sm text-gray-600">{ticket.requestDate}</span>
                               </td>
                               <td className="px-6 py-4">
                                  <div className="flex items-center gap-2">
                                     <Avatar name={ticket.assignedTo} size="xs" />
                                     <span className="text-sm text-gray-700">{ticket.assignedTo}</span>
                                  </div>
                               </td>
                            </tr>
                         ))
                      ) : (
                         <tr>
                            <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                               <TicketIcon size={32} className="mx-auto text-gray-300 mb-3" />
                               <p>No tickets found matching your criteria.</p>
                            </td>
                         </tr>
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerTicketsPage;