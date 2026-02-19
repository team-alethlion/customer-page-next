import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from './constants';
import { ArrowLeft, Mail, Phone, MapPin, Globe, Calendar, Clock, Edit2, MoreHorizontal, Ticket, Activity, StickyNote } from 'lucide-react';
import Avatar from './components/ui/Avatar';
import { fetchCustomerByIdAction } from './actions/customer';
import { Customer } from './types';

const CustomerDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'tickets' | 'activity'>('overview');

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
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Not Found</h2>
        <button onClick={() => navigate('/')} className="text-indigo-600 hover:text-indigo-800 font-medium">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2 text-sm text-gray-500 hidden sm:flex">
            <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/')}>Customer</span>
            <span>/</span>
            <span className="text-gray-900 font-medium">{customer.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Edit2 size={16} />
              <span className="hidden sm:inline">Edit Profile</span>
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
              <MoreHorizontal size={20} />
            </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          
          {/* Left Column: Profile Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col items-center text-center mb-6">
                  <Avatar src={customer.avatar} name={customer.name} size="xl" className="mb-4" />
                  <h1 className="text-xl font-bold text-gray-900">{customer.name}</h1>
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                    <Avatar src={customer.organization.logo} name={customer.organization.name} size="xs" shape="square" />
                    <span>{customer.organization.name}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    {customer.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full border border-gray-200">
                        {tag}
                      </span>
                    ))}
                  </div>
              </div>

              <div className="border-t border-gray-100 pt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">Email</p>
                    <a href={`mailto:${customer.email}`} className="text-indigo-600 hover:underline break-all">{customer.email}</a>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">Phone</p>
                    <p className="text-gray-900">{customer.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">Location</p>
                    <p className="text-gray-900">{customer.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <Globe size={16} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">Timezone</p>
                    <p className="text-gray-900">{customer.timezone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Metadata</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Customer ID</span>
                  <span className="font-mono text-gray-700">{customer.id}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Source</span>
                  <span className="font-medium text-gray-900">{customer.source}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Date Created</span>
                  <span className="text-gray-900">{customer.dateCreated}</span>
                </div>
                  <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Language</span>
                  <span className="text-gray-900">{customer.language}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                      <Ticket size={16} className="text-indigo-500" />
                      <span className="text-xs font-bold text-gray-500 uppercase">Total Tickets</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{customer.totalTickets}</span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                      <Clock size={16} className="text-amber-500" />
                      <span className="text-xs font-bold text-gray-500 uppercase">Avg Response</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{customer.avgResponseTime}</span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                      <Activity size={16} className="text-emerald-500" />
                      <span className="text-xs font-bold text-gray-500 uppercase">CSAT Score</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">4.8/5</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[500px]">
                <div className="flex border-b border-gray-200 overflow-x-auto">
                  {['overview', 'tickets', 'activity'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`flex-1 py-4 px-4 text-sm font-medium capitalize transition-colors relative whitespace-nowrap
                        ${activeTab === tab ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}
                      `}
                    >
                      {tab}
                      {activeTab === tab && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"></div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">About {customer.name}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {customer.name} is a key stakeholder at {customer.organization.name}. 
                          They frequently contact support regarding integration issues and billing inquiries. 
                          Prefers communication via {customer.source === 'Email' ? 'Email' : 'Phone'}.
                        </p>
                      </div>
                      
                      <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4">
                          <div className="flex gap-3">
                            <StickyNote size={20} className="text-yellow-600" />
                            <div>
                              <h5 className="text-sm font-bold text-yellow-800">Internal Note</h5>
                              <p className="text-sm text-yellow-700 mt-1">
                                Please double-check invoice #INV-2023-001 before responding to billing tickets.
                              </p>
                            </div>
                          </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'tickets' && (
                      <div className="space-y-4">
                        {customer.tickets.length > 0 ? (
                          customer.tickets.map(ticket => (
                            <div key={ticket.id} className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors cursor-pointer group">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                      <span className="font-mono text-xs text-gray-500">#{ticket.id}</span>
                                      <h5 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{ticket.title}</h5>
                                  </div>
                                  <p className="text-xs text-gray-500">Created {ticket.requestDate} • Assigned to {ticket.assignedTo}</p>
                                </div>
                                <span className={`px-2 py-1 text-xs font-bold rounded uppercase
                                  ${ticket.status === 'Open' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}
                                `}>
                                  {ticket.status}
                                </span>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-12 text-gray-500">
                              <Ticket size={48} className="mx-auto text-gray-300 mb-4" />
                              <p>No active tickets found.</p>
                          </div>
                        )}
                      </div>
                  )}

                  {activeTab === 'activity' && (
                      <div className="space-y-6">
                        {customer.activities.length > 0 ? (
                            <div className="relative border-l-2 border-gray-100 ml-4 space-y-8">
                              {customer.activities.map(activity => (
                                  <div key={activity.id} className="relative pl-6">
                                    <div className="absolute -left-[9px] top-0 bg-white p-1">
                                        <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-900">{activity.description}</p>
                                        <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                                    </div>
                                  </div>
                              ))}
                            </div>
                        ) : (
                          <div className="text-center py-12 text-gray-500">
                              <Activity size={48} className="mx-auto text-gray-300 mb-4" />
                              <p>No recent activity recorded.</p>
                          </div>
                        )}
                      </div>
                  )}
                </div>
            </div>
          </div>

        </div>
      </main>
    </>
  );
};

export default CustomerDetailsPage;