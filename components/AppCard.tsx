import React from 'react';
import { LucideIcon, ArrowUpRight, Activity } from 'lucide-react';

interface AppCardProps {
  label: string;
  subLabel?: string;
  icon: LucideIcon;
  onClick?: () => void;
}

export const AppCard: React.FC<AppCardProps> = ({ label, subLabel, icon: Icon, onClick }) => {
  return (
    <div 
      onClick={onClick || (() => console.log(`Navigating to ${label}...`))}
      className="group/card relative flex flex-col p-4 rounded-xl transition-all duration-300 cursor-pointer 
      bg-[#18181B] border border-white/[0.06]
      hover:bg-[#1C1C20] hover:border-white/[0.12] 
      hover:shadow-[0_0_20px_rgba(0,0,0,0.4)]
      active:scale-[0.98]
      h-[8.5rem] w-full overflow-hidden"
    >
      {/* Top Row: Icon and Status */}
      <div className="flex justify-between items-start mb-3">
        <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-gray-400 group-hover/card:text-purple-300 group-hover/card:border-purple-500/20 group-hover/card:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-300">
          <Icon 
            size={20} 
            strokeWidth={1.5}
          />
        </div>
        
        {/* Mock Status / Interactive hint */}
        <div className="flex gap-2 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
             <div className="p-1 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors">
                <ArrowUpRight size={14} />
             </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col z-10 mt-auto">
        <h4 className="text-gray-200 text-xs font-semibold tracking-wide group-hover/card:text-white transition-colors duration-200 truncate pr-2">
          {label}
        </h4>
        
        {subLabel && (
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="w-1 h-1 rounded-full bg-gray-700 group-hover/card:bg-purple-500 transition-colors duration-300"></span>
            <span className="text-gray-500 text-[10px] font-medium tracking-wide truncate group-hover/card:text-gray-400">
                {subLabel}
            </span>
          </div>
        )}
      </div>

      {/* Hover Gradients & Accents */}
      
      {/* 1. Bottom Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent scale-x-0 group-hover/card:scale-x-100 transition-transform duration-500 ease-out"></div>
      
      {/* 2. Top Right Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-[50px] rounded-full pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>

    </div>
  );
};
