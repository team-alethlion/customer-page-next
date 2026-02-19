"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import { addTicketAction, updateTicketAction } from '@/actions/customer';
import { Customer, Ticket } from '@/types';
import dynamic from 'next/dynamic';

const TicketStats = dynamic(() => import('@/components/tickets/TicketStats'));
const TicketList = dynamic(() => import('@/components/tickets/TicketList'));
const CreateTicketModal = dynamic(() => import('@/components/tickets/CreateTicketModal'));
const TicketPreview = dynamic(() => import('@/components/tickets/TicketPreview'));

interface CustomerTicketsClientProps {
  initialCustomer: Customer;
}

const CustomerTicketsClient: React.FC<CustomerTicketsClientProps> = ({ initialCustomer }) => {
  const router = useRouter();
  const [customer, setCustomer] = useState<Customer>(initialCustomer);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const handleCreateTicket = async (ticketData: Omit<Ticket, 'id' | 'requestDate'>) => {
    const updatedCustomer = await addTicketAction(customer.id, ticketData);
    if (updatedCustomer) {
      setCustomer(updatedCustomer);
      setIsCreateModalOpen(false);
      router.refresh();
    }
  };

  const handleUpdateTicket = async (ticketId: string, updates: Partial<Ticket>) => {
    const updatedCustomer = await updateTicketAction(customer.id, ticketId, updates);
    if (updatedCustomer) {
      setCustomer(updatedCustomer);

      // Update local selected ticket state to reflect changes immediately
      if (selectedTicket && selectedTicket.id === ticketId) {
        setSelectedTicket({ ...selectedTicket, ...updates });
      }
      router.refresh();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900 relative transition-colors">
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
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Tickets</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hidden sm:flex">
                <span className="cursor-pointer hover:text-gray-900 dark:hover:text-white" onClick={() => router.push('/')}>Customer</span>
                <span>/</span>
                <span className="cursor-pointer hover:text-gray-900 dark:hover:text-white" onClick={() => router.push(`/customer/${customer.id}`)}>{customer.name}</span>
                <span>/</span>
                <span>Tickets</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Create Ticket</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <TicketStats tickets={customer.tickets} totalTickets={customer.totalTickets} />
          <TicketList 
            tickets={customer.tickets} 
            onTicketClick={(ticket) => setSelectedTicket(ticket)} 
          />
        </div>
      </main>

      <CreateTicketModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSave={handleCreateTicket}
      />

      {/* Ticket Management Sidebar */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 md:absolute md:inset-y-0 md:right-0 md:left-auto md:z-20 md:w-auto shadow-xl animate-slide-in-right">
          {/* Backdrop for mobile */}
          <div 
             className="fixed inset-0 bg-gray-900/50 md:hidden z-[-1] backdrop-blur-sm"
             onClick={() => setSelectedTicket(null)}
          />
          <TicketPreview 
            ticket={selectedTicket}
            customer={customer}
            onClose={() => setSelectedTicket(null)}
            onUpdate={handleUpdateTicket}
          />
        </div>
      )}
    </div>
  );
};

export default CustomerTicketsClient;
