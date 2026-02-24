
import React from 'react';
import { Bell, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="h-16 border-bottom border-zinc-200 bg-white flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-zinc-800">
          Welcome back, {user?.name}
        </h2>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-zinc-500 hover:bg-zinc-100 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-zinc-200">
          <div className="text-right">
            <p className="text-sm font-medium text-zinc-900 leading-none">{user?.name}</p>
            <p className="text-xs text-zinc-500 mt-1">{user?.email}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
            {user?.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};
