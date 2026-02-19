import React from 'react';
import { Ticket as TicketIcon, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { Ticket } from '../../types';

interface TicketStatsProps {
  tickets: Ticket[];
  totalTickets: number;
}

const TicketStats: React.FC<TicketStatsProps> = ({ tickets, totalTickets }) => {
  const openCount = tickets.filter(t => t.status === 'Open').length;
  const pendingCount = tickets.filter(t => t.status === 'Pending').length;
  const closedCount = tickets.filter(t => t.status === 'Closed').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Tickets</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{totalTickets}</p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
          <TicketIcon size={20} />
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Open</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{openCount}</p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
          <AlertCircle size={20} />
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pending</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">{pendingCount}</p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
          <Clock size={20} />
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Closed</p>
          <p className="text-2xl font-bold text-gray-600 mt-1">{closedCount}</p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
          <CheckCircle size={20} />
        </div>
      </div>
    </div>
  );
};

export default TicketStats;