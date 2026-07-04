import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-surface flex flex-col select-none">
      {/* Top Navbar — Figma: logo left, Support button right */}
      <header className="h-14 flex items-center justify-between px-8 border-b border-border-custom bg-white">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 bg-primary rounded-md flex items-center justify-center text-white select-none">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="2" width="6" height="4" rx="1" fill="white"/>
              <rect x="9" y="2" width="6" height="4" rx="1" fill="white"/>
              <rect x="1" y="10" width="6" height="4" rx="1" fill="white"/>
              <rect x="9" y="10" width="6" height="4" rx="1" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-base text-primary tracking-tight">RageJEX Transit</span>
        </div>
        <button
          onClick={() => alert('Support portal is offline in mock mode.')}
          className="text-sm font-medium text-neutral-600 border border-border-custom px-4 py-1.5 rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
        >
          Support
        </button>
      </header>

      {/* Main Auth Content — centered with subtle background */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:80px_80px]">
        <div className="w-full max-w-[420px]">
          <Outlet />
        </div>
      </main>

      {/* Footer — Figma: brand + copyright left, legal links right */}
      <footer className="h-14 flex items-center justify-between px-8 border-t border-border-custom bg-white text-xs text-neutral-400 font-medium">
        <div>
          <span className="font-bold text-neutral-600">RageJEX TransitOS</span>
          <span className="ml-4">© {new Date().getFullYear()} RageJEX Transit.</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => alert('Legal info is unavailable.')} className="hover:text-primary transition-colors cursor-pointer">Legal</button>
          <button onClick={() => alert('Privacy policy is unavailable.')} className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</button>
          <button onClick={() => alert('Enterprise support is offline.')} className="hover:text-primary transition-colors cursor-pointer">Enterprise Support</button>
          <button onClick={() => alert('System status is normal.')} className="hover:text-primary transition-colors cursor-pointer">System Status</button>
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;
