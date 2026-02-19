import React from 'react';
import { Outlet, useLocation, useNavigate } from '../constants';
import Sidebar from './Sidebar';

const Layout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active item based on current path
  const getActiveItem = () => {
    const path = location.pathname;
    if (path === '/' || path.startsWith('/customer')) return 'Customer';
    // Add other mappings as needed
    return 'Dashboard';
  };

  const handleItemClick = (label: string) => {
    // Simple navigation logic
    if (label === 'Dashboard' || label === 'Customer') {
      navigate('/');
    }
    // Future: Add other routes here
  };

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
      <Sidebar activeItem={getActiveItem()} onItemClick={handleItemClick} />
      <div className="flex flex-col flex-1 h-screen overflow-hidden relative">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;