import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Zap, 
  Bus, 
  Compass, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

const Sidebar = ({
  activeRoute = '',
  onLogout,
  onClose
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      label: 'Live Operations',
      path: '/live-operations',
      icon: Zap
    },
    {
      label: 'Fleet',
      path: '/fleet',
      icon: Bus
    },
    {
      label: 'Routes',
      path: '/routes',
      icon: Compass
    }
  ];

  const handleNav = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <aside className="w-56 bg-white flex flex-col h-full border-r border-border-custom overflow-y-auto">
      {/* Brand Logo — matches Figma: icon + "Transit" */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-border-custom">
        <div className="h-7 w-7 bg-primary rounded-md flex items-center justify-center text-white font-bold text-sm select-none">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="2" width="6" height="4" rx="1" fill="white"/>
            <rect x="9" y="2" width="6" height="4" rx="1" fill="white"/>
            <rect x="1" y="10" width="6" height="4" rx="1" fill="white"/>
            <rect x="9" y="10" width="6" height="4" rx="1" fill="white"/>
          </svg>
        </div>
        <span className="font-bold text-base text-primary tracking-tight select-none">Transit</span>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-3 py-5 flex flex-col gap-0.5">
        {menuItems.map((item) => {
          const isActive = currentPath === item.path;
          const Icon = item.icon;

          return (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 text-left w-full cursor-pointer relative ${
                isActive 
                  ? 'bg-neutral-100 text-primary font-semibold' 
                  : 'text-neutral-500 hover:text-primary hover:bg-neutral-50'
              }`}
            >
              {/* Active indicator bar (left border, matching Figma) */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-primary rounded-r-full" />
              )}
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-border-custom flex flex-col gap-0.5">
        <button
          onClick={() => alert('Support portal is offline in mock mode.')}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-500 hover:text-primary hover:bg-neutral-50 text-left w-full cursor-pointer font-medium"
        >
          <HelpCircle size={18} />
          <span>Support</span>
        </button>
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-500 hover:text-red-600 hover:bg-red-50 text-left w-full cursor-pointer font-medium"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
