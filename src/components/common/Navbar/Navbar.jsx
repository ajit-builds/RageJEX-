import React, { useState, useEffect } from 'react';
import { Bell, Radio, Clock, Menu } from 'lucide-react';
import Avatar from '../Avatar';
import SearchBar from '../SearchBar';

const Navbar = ({
  pageTitle = 'Transit Portal',
  user = { name: 'Ajit Singh', initials: 'AS' },
  systemStatus = 'ONLINE',
  onSearchChange,
  searchValue = '',
  onMenuClick
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 border-b border-border-custom bg-white flex items-center justify-between px-4 md:px-6 select-none sticky top-0 z-40">
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-2">
        <button 
          onClick={onMenuClick}
          className="xl:hidden p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-500 transition-colors cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg md:text-xl font-bold text-primary m-0 whitespace-nowrap">
          {pageTitle}
        </h1>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-lg mx-3 md:mx-8 min-w-[120px]">
        <SearchBar 
          placeholder="Search routes, buses..." 
          value={searchValue} 
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      {/* Right: Action Icons & Status */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Notification Bell */}
        <button 
          onClick={() => alert('Notifications panel is empty.')}
          className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-neutral-100 text-neutral-500 transition-colors relative cursor-pointer"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-critical" />
        </button>

        {/* Broadcast / Live Signal - hidden on mobile/tablet (<768px) */}
        <button 
          className="hidden md:flex h-9 w-9 rounded-lg items-center justify-center hover:bg-neutral-100 text-neutral-500 transition-colors cursor-pointer"
          title="Live broadcast"
        >
          <Radio size={18} />
        </button>

        {/* Clock - hidden on mobile/tablet (<768px) */}
        <button 
          className="hidden md:flex h-9 w-9 rounded-lg items-center justify-center hover:bg-neutral-100 text-neutral-500 transition-colors cursor-pointer"
          title="System clock"
        >
          <Clock size={18} />
        </button>

        {/* System Live Status */}
        <div className="flex items-center gap-1.5 text-xs md:text-sm font-semibold text-green-600">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="hidden sm:inline">System Live</span>
        </div>

        {/* Avatar */}
        <Avatar initials={user.initials} size="medium" />
      </div>
    </header>
  );
};

export default Navbar;
