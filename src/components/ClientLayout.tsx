"use client";

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { Menu } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Dark mode handling
  useEffect(() => {
    // Check local storage or system preference on load
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Determine active item based on current path
  const getActiveItem = () => {
    const path = pathname;
    if (path === '/' || path.startsWith('/customer')) return 'Customer';
    if (path.startsWith('/tickets')) return 'Ticket';
    return 'Dashboard';
  };

  const handleItemClick = (label: string) => {
    if (label === 'Dashboard') {
      router.push('/');
    } else if (label === 'Customer') {
      router.push('/');
    } else if (label === 'Ticket') {
      router.push('/tickets');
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

        {children}
      </div>
    </div>
  );
};
