import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from './constants';
import Layout from './components/Layout';

// Code Splitting
const Dashboard = React.lazy(() => import('./Dashboard'));
const CustomerDetailsPage = React.lazy(() => import('./CustomerDetailsPage'));
const CustomerTicketsPage = React.lazy(() => import('./CustomerTicketsPage'));
const CustomerActivityPage = React.lazy(() => import('./CustomerActivityPage'));
const TicketsPage = React.lazy(() => import('./TicketsPage'));

const LoadingFallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading KirriDesk...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  useEffect(() => {
    // Check local storage or system preference on load
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <Router>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tickets" element={<TicketsPage />} />
            <Route path="/customer/:id" element={<CustomerDetailsPage />} />
            <Route path="/customer/:id/tickets" element={<CustomerTicketsPage />} />
            <Route path="/customer/:id/activity" element={<CustomerActivityPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;