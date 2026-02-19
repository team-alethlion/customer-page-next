"use client";

import React, { useState, useMemo } from 'react';
import { Customer } from '@/types';
import { updateTicketAction } from '@/actions/customer';
import { useRouter } from 'next/navigation';
import { Ticket as TicketIcon } from 'lucide-react';
import dynamic from 'next/dynamic';

const TicketStats = dynamic(() => import('@/components/tickets/TicketStats'));
const TicketList = dynamic(() => import('@/components/tickets/TicketList'));
const TicketPreview = dynamic(() => import('@/components/tickets/TicketPreview'));

interface TicketsClientProps {
  initialCustomers: Customer[];
}

const TicketsClient: React.FC<TicketsClientProps> = ({ initialCustomers }) => {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const router = useRouter();

  const allTickets = useMemo(() => {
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

  const selectedTicket = useMemo(() => {
    if (!selectedTicketId) return null;
    return allTickets.find(t => t.id === selectedTicketId) || null;
  }, [allTickets, selectedTicketId]);

  const selectedCustomerFull = useMemo(() => {
    if (!selectedTicket?.customer) return null;
    return customers.find(c => c.id === selectedTicket.customer!.id) || null;
  }, [customers, selectedTicket]);


  const handleUpdateTicket = async (ticketId: string, updates: any) => {
    if (selectedTicket && selectedTicket.customer) {
      const customerId = selectedTicket.customer.id;
      const updatedCustomer = await updateTicketAction(customerId, ticketId, updates);
      
      if (updatedCustomer) {
          setCustomers(prev => prev.map(c => c.id === customerId ? updatedCustomer : c));
      }
      router.refresh();
    }
  };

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
          onClick={() => router.push('/')}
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
            onTicketClick={(ticket) => setSelectedTicketId(ticket.id)}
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
             onClick={() => setSelectedTicketId(null)}
          />
          <TicketPreview 
            ticket={selectedTicket}
            customer={selectedCustomerFull}
            onClose={() => setSelectedTicketId(null)}
            onUpdate={handleUpdateTicket}
          />
        </div>
      )}
    </div>
  );
};

export default TicketsClient;
