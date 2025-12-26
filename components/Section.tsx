import React from 'react';
import { AppGroup } from '../types';
import { AppCard } from './AppCard';
import { FolderOpen } from 'lucide-react';

interface SectionProps {
  group: AppGroup;
  onAppClick?: (id: string) => void;
}

export const Section: React.FC<SectionProps> = ({ group, onAppClick }) => {
  return (
    <div className="break-inside-avoid mb-6">
      <div className="bg-[#121215] border border-white/[0.06] rounded-[24px] p-1 shadow-2xl shadow-black/20 overflow-hidden group/panel">
        
        {/* Inner Container with slight contrast */}
        <div className="bg-[#0E0E10] rounded-[20px] p-5 sm:p-6 relative overflow-hidden">
             
            {/* Decorative Top Highlight */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-50"></div>

            {/* Group Header (Level 1) */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.04] relative">
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#18181B] border border-white/5 flex items-center justify-center text-gray-400 shadow-inner">
                    <FolderOpen size={18} strokeWidth={1.5} />
                </div>
                <div>
                    <h2 className="text-lg text-white font-medium tracking-tight leading-none mb-1.5">
                        {group.title}
                    </h2>
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
                        Módulo Core
                    </p>
                </div>
            </div>
            
            <div className="hidden sm:flex items-center px-3 py-1 rounded-full bg-[#18181B] border border-white/5 text-[10px] font-mono text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50 mr-2 animate-pulse"></span>
                {group.sections.length} ÁREAS
            </div>
            </div>

            {/* Sections Grid/List */}
            <div className="space-y-10">
            {group.sections.map((section, idx) => (
                <div key={`${group.title}-section-${idx}`} className="relative">
                
                {/* Section Header (Level 2) - Architectural Line */}
                <div className="flex items-center gap-4 mb-5">
                     <h3 className="text-xs text-gray-300 font-semibold tracking-wider uppercase whitespace-nowrap">
                        {section.title}
                     </h3>
                     <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>

                {/* Grid of Micro-apps (Level 3) */}
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-3">
                    {section.items.map((item, itemIdx) => (
                    <AppCard 
                        key={`${section.title}-item-${itemIdx}`}
                        label={item.label}
                        subLabel={item.subLabel}
                        icon={item.icon}
                        onClick={() => onAppClick?.(item.id)}
                    />
                    ))}
                </div>
                </div>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
};
