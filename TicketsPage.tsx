import React, { useEffect, useState, useMemo } from 'react';
import { fetchCustomersAction, updateTicketAction } from './actions/customer';
import { Customer, Ticket } from './types';
import TicketStats from './components/tickets/TicketStats';
import TicketList, { TicketWithCustomer } from './components/tickets/TicketList';
import TicketPreview from './components/tickets/TicketPreview';
import { useNavigate } from './constants';
import { Ticket as TicketIcon } from 'lucide-react';

const TicketsPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState<TicketWithCustomer | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    // Fetching all customers to aggregate tickets
    // In a real API this would be a specific endpoint for tickets
    const data = await fetchCustomersAction({ search: '', organization: '', source: '', tag: '' }, 'dateCreated', 'desc');
    setCustomers(data);
    setLoading(false);
  };

  const allTickets: TicketWithCustomer[] = useMemo(() => {
    return customers.flatMap(customer => 
      customer.tickets.map(ticket => ({
        ...ticket,
        customer: {
          id: customer.id,
          name: customer.name,
          avatar: customer.avatar
        }
      }))
    );
  }, [customers]);

  const handleUpdateTicket = async (ticketId: string, updates: Partial<Ticket>) => {
    if (selectedTicket && selectedTicket.customer) {
      const customerId = selectedTicket.customer.id;
      const updatedCustomer = await updateTicketAction(customerId, ticketId, updates);
      
      if (updatedCustomer) {
        // Update local state to reflect changes
        setCustomers(prev => prev.map(c => c.id === customerId ? updatedCustomer : c));
        setSelectedTicket(prev => prev ? ({ ...prev, ...updates }) : null);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Helper to find full customer object for the preview component
  const getSelectedTicketCustomer = (): Customer | null => {
    if (!selectedTicket?.customer) return null;
    return customers.find(c => c.id === selectedTicket.customer!.id) || null;
  };

  const selectedCustomerFull = getSelectedTicketCustomer();

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 relative transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 md:px-8 py-5 flex items-center justify-between sticky top-0 z-10 transition-colors">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <TicketIcon className="text-indigo-600 dark:text-indigo-400" />
            All Tickets
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage support requests from all customers</p>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
        >
          Go to Dashboard
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-6">
          <TicketStats tickets={allTickets} totalTickets={allTickets.length} />
          
          <TicketList 
            tickets={allTickets} 
            onTicketClick={(ticket) => setSelectedTicket(ticket)}
            showCustomer={true}
          />
        </div>
      </main>

      {/* Ticket Preview Sidebar */}
      {selectedTicket && selectedCustomerFull && (
        <div className="fixed inset-0 z-50 md:absolute md:inset-y-0 md:right-0 md:left-auto md:z-20 md:w-auto shadow-xl animate-slide-in-right">
          {/* Backdrop for mobile */}
          <div 
             className="fixed inset-0 bg-gray-900/50 md:hidden z-[-1] backdrop-blur-sm"
             onClick={() => setSelectedTicket(null)}
          />
          <TicketPreview 
            ticket={selectedTicket}
            customer={selectedCustomerFull}
            onClose={() => setSelectedTicket(null)}
            onUpdate={handleUpdateTicket}
          />
        </div>
      )}
    </div>
  );
};

export default TicketsPage;