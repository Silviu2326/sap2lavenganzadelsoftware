import React from 'react';
import { Search, LayoutGrid, HelpCircle, Bell } from 'lucide-react';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 
      bg-[#0B0B0D]/80 backdrop-blur-xl border-b border-white/[0.04]">
      
      {/* Left: App Launcher Icon */}
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-white/[0.05] transition-colors text-gray-400 hover:text-white group">
          <LayoutGrid size={20} strokeWidth={1.5} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
        <div className="hidden md:flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Online</span>
        </div>
      </div>

      {/* Center: Omnibar */}
      <div className="flex-1 max-w-2xl mx-6">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className={`h-4 w-4 transition-colors ${searchQuery ? 'text-purple-400' : 'text-gray-500 group-focus-within:text-gray-300'}`} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-[#16161A] text-gray-200 text-sm font-light border border-white/[0.08] rounded-full py-2.5 pl-10 pr-4 
              placeholder-gray-600 focus:outline-none focus:border-purple-500/30 focus:bg-[#1A1A1E] focus:ring-4 focus:ring-purple-900/10
              shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)] transition-all duration-300"
            placeholder="Buscar aplicación, transacción o reporte (Ctrl+K)..."
          />
          {searchQuery && (
             <button 
                onClick={() => onSearchChange('')}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-white"
             >
                <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded-full">ESC</span>
             </button>
          )}
        </div>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center space-x-4">
        <button className="text-gray-500 hover:text-white transition-colors">
          <HelpCircle size={20} strokeWidth={1.5} />
        </button>
        <button className="text-gray-500 hover:text-white transition-colors relative">
          <Bell size={20} strokeWidth={1.5} />
          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full border-2 border-[#0B0B0D]"></span>
        </button>
        
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 border border-white/10 overflow-hidden cursor-pointer hover:border-purple-500/50 transition-all hover:scale-105 shadow-lg">
          <img 
            src="https://picsum.photos/seed/user/100/100" 
            alt="User" 
            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" 
          />
        </div>
      </div>
    </div>
  );
};
