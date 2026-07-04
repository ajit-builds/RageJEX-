import React, { useContext, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import Navbar from '../../components/common/Navbar';
import { AuthContext } from '../../context/AuthContext';

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const { logout, user } = useContext(AuthContext) || { logout: () => navigate('/'), user: { name: 'Ajit Singh', initials: 'AS' } };
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Reset scroll and close sidebar on navigation
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    const timer = setTimeout(() => {
      setIsSidebarOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Handle escape key to close drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };
    if (isSidebarOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSidebarOpen]);

  // Disable body scroll when mobile drawer is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen]);

  const getPageTitle = () => {
    return 'Transit Portal';
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      setIsSidebarOpen(false);
      logout();
      navigate('/');
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-surface select-none relative">
      {/* 1. Desktop Fixed Sidebar (visible only >= 1280px) */}
      <div className="hidden xl:block flex-shrink-0 h-full">
        <Sidebar activeRoute={location.pathname} onLogout={handleLogout} />
      </div>

      {/* 2. Mobile/Tablet Off-canvas Sidebar Drawer (visible only < 1280px) */}
      <div 
        className={`fixed inset-0 z-50 xl:hidden transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop (semi-transparent) */}
        <div 
          className="absolute inset-0 bg-black/40 transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
        
        {/* Drawer Container (slides from left) */}
        <div 
          className={`absolute top-0 left-0 bottom-0 z-10 w-56 transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <Sidebar 
            activeRoute={location.pathname} 
            onLogout={handleLogout} 
            onClose={() => setIsSidebarOpen(false)}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar Header */}
        <Navbar 
          pageTitle={getPageTitle()} 
          user={user}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Dynamic Inner Router Page Container with responsive padding: 16px on mobile, 24px on tablet, 32px on desktop */}
        <main ref={mainRef} className="flex-1 overflow-y-auto p-4 md:p-6 xl:p-8 select-text">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
