import React, { useState } from 'react';
import { Outlet, useLocation, useNavigate } from '../constants';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

const Layout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Determine active item based on current path
  const getActiveItem = () => {
    const path = location.pathname;
    if (path === '/' || path.startsWith('/customer')) return 'Customer';
    if (path.startsWith('/tickets')) return 'Ticket';
    return 'Dashboard';
  };

  const handleItemClick = (label: string) => {
    if (label === 'Dashboard') {
      navigate('/');
    } else if (label === 'Customer') {
      navigate('/');
    } else if (label === 'Ticket') {
      navigate('/tickets');
    }
    
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen w-full bg-gray-50 dark:bg-gray-900 overflow-hidden font-sans transition-colors duration-200">
      <Sidebar 
        activeItem={getActiveItem()} 
        onItemClick={handleItemClick} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex flex-col flex-1 h-screen overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between flex-shrink-0 z-10 transition-colors duration-200">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-1 -ml-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
          >
            <Menu size={24} />
          </button>
          <span className="font-bold text-gray-800 dark:text-gray-100">KirriDesk</span>
          <div className="w-8" /> {/* Spacer for centering */}
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default Layout;