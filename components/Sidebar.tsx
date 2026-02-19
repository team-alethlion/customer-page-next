import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  Bell, 
  Ticket, 
  Book, 
  Users, 
  MessageSquare, 
  BarChart, 
  Phone, 
  MessageCircle, 
  Plus, 
  HelpCircle,
  Settings,
  X,
  Moon,
  Sun
} from 'lucide-react';
import { SIDEBAR_ITEMS } from '../data/navigation';

interface SidebarProps {
  activeItem: string;
  onItemClick: (label: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick, isOpen = false, onClose }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Sync state with DOM on mount
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const handleGenericClick = (label: string) => {
    console.log(`Sidebar action: ${label}`);
    onItemClick(label);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gray-100 dark:bg-gray-900 h-screen flex flex-col border-r border-gray-200 dark:border-gray-800 flex-shrink-0 transition-all duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header / User */}
        <div className="p-4 flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-900 text-white flex items-center justify-center font-bold text-xs">
                FIK
              </div>
              <div>
                <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100">Fikri Studio</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Agent Admin</p>
              </div>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => alert('Settings clicked')}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded hidden md:block"
            >
               <Settings size={16} />
            </button>
            {/* Close button for mobile */}
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded md:hidden"
            >
               <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = {
              LayoutDashboard, Inbox, Bell, Ticket, Book, Users, MessageSquare, BarChart
            }[item.icon] || LayoutDashboard;

            const isActive = activeItem === item.label;

            return (
              <div
                key={item.label}
                onClick={() => handleGenericClick(item.label)}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                  isActive 
                    ? 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </div>
            );
          })}

          <div className="mt-8 mb-2 px-3 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Conversation
          </div>
          <div 
            onClick={() => handleGenericClick('Call')}
            className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
               <Phone size={18} />
               <div>
                 <p className="font-medium">Call</p>
                 <p className="text-xs text-gray-500 dark:text-gray-500">(123) 45678...</p>
               </div>
            </div>
            <span className="bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">1</span>
          </div>
          <div 
            onClick={() => handleGenericClick('Side Conversation')}
            className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md cursor-pointer transition-colors"
          >
             <div className="flex items-center gap-3">
               <MessageCircle size={18} />
               <span>Side Conversa...</span>
             </div>
             <span className="text-xs text-gray-500 dark:text-gray-500">0</span>
          </div>

          <div className="mt-8 mb-2 px-3 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Pinned Tickets
          </div>
          <div className="space-y-1">
            <div 
              onClick={() => handleGenericClick('Pinned Ticket #TC-192')}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md cursor-pointer transition-colors"
            >
               <span className="w-2 h-2 rounded-full bg-green-500"></span>
               <span className="truncate">#TC-192 production...</span>
            </div>
            <div 
              onClick={() => handleGenericClick('Pinned Ticket #TC-191')}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md cursor-pointer transition-colors"
            >
               <span className="w-2 h-2 rounded-full bg-green-500"></span>
               <span className="truncate">#TC-191 payment...</span>
            </div>
          </div>
          
          <div className="mt-4 px-3">
             <button 
              onClick={() => alert('Feature coming soon: Add custom sidebar sections')}
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white w-full text-left transition-colors"
             >
               <Plus size={16} />
               Add new
             </button>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
           <button 
             onClick={toggleTheme}
             className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors w-full"
           >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
           </button>
           
           <div 
            onClick={() => alert('Support portal opening...')}
            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-6 cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors"
           >
              <HelpCircle size={18} />
              Help & Support
           </div>
           <div className="flex items-center justify-between">
             <div className="flex items-center gap-2">
               <span className="font-bold text-gray-800 dark:text-white">Kirridesk</span>
             </div>
             <div 
              onClick={() => alert('Quick search activated (⌘K)')}
              className="border border-gray-300 dark:border-gray-700 rounded p-1 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
             >
               <span className="text-xs text-gray-500 dark:text-gray-400">⌘K</span>
             </div>
           </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;