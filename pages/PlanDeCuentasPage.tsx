import React, { useState } from 'react';
import { 
  ArrowLeft, Search, Filter, MoreHorizontal, 
  ChevronRight, ChevronDown, Plus, FileText, 
  Folder, FolderOpen, Download, Upload 
} from 'lucide-react';

// Mock Data for Chart of Accounts
interface AccountNode {
  id: string;
  code: string;
  name: string;
  type: 'group' | 'account';
  balance: number;
  level: number;
  children?: AccountNode[];
  expanded?: boolean;
}

const INITIAL_DATA: AccountNode[] = [
  {
    id: '1', code: '10000', name: 'ACTIVO', type: 'group', balance: 1250000.00, level: 0, expanded: true,
    children: [
      {
        id: '11', code: '11000', name: 'ACTIVO CORRIENTE', type: 'group', balance: 450000.00, level: 1, expanded: true,
        children: [
          {
            id: '111', code: '11100', name: 'Disponible', type: 'group', balance: 120000.00, level: 2, expanded: false,
            children: [
               { id: '11101', code: '11101001', name: 'Caja General', type: 'account', balance: 5000.00, level: 3 },
               { id: '11102', code: '11102001', name: 'Banco Nacional - Operativa', type: 'account', balance: 85000.00, level: 3 },
               { id: '11103', code: '11102002', name: 'Banco Extranjero USD', type: 'account', balance: 30000.00, level: 3 },
            ]
          },
          {
             id: '112', code: '11200', name: 'Clientes', type: 'group', balance: 280000.00, level: 2, expanded: false,
             children: [
                { id: '11201', code: '11201001', name: 'Clientes Nacionales', type: 'account', balance: 200000.00, level: 3 },
                { id: '11202', code: '11201002', name: 'Clientes Exterior', type: 'account', balance: 80000.00, level: 3 },
             ]
          }
        ]
      },
      {
        id: '12', code: '12000', name: 'ACTIVO NO CORRIENTE', type: 'group', balance: 800000.00, level: 1, expanded: false,
        children: [
          { id: '121', code: '12100', name: 'Inmovilizado Material', type: 'group', balance: 750000.00, level: 2 },
          { id: '122', code: '12200', name: 'Inmovilizado Intangible', type: 'group', balance: 50000.00, level: 2 }
        ]
      }
    ]
  },
  {
    id: '2', code: '20000', name: 'PASIVO', type: 'group', balance: -900000.00, level: 0, expanded: true,
    children: [
      {
        id: '21', code: '21000', name: 'PASIVO CORRIENTE', type: 'group', balance: -300000.00, level: 1, expanded: true,
        children: [
           { id: '211', code: '21100', name: 'Proveedores', type: 'group', balance: -150000.00, level: 2 },
           { id: '212', code: '21200', name: 'Acreedores Varios', type: 'group', balance: -50000.00, level: 2 },
           { id: '213', code: '21300', name: 'Deudas a Corto Plazo', type: 'group', balance: -100000.00, level: 2 }
        ]
      }
    ]
  }
];

interface PlanDeCuentasPageProps {
  onBack: () => void;
}

export const PlanDeCuentasPage: React.FC<PlanDeCuentasPageProps> = ({ onBack }) => {
  const [data, setData] = useState<AccountNode[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState('');

  // Recursive toggle function
  const toggleNode = (nodes: AccountNode[], id: string): AccountNode[] => {
    return nodes.map(node => {
      if (node.id === id) {
        return { ...node, expanded: !node.expanded };
      }
      if (node.children) {
        return { ...node, children: toggleNode(node.children, id) };
      }
      return node;
    });
  };

  const handleToggle = (id: string) => {
    setData(prev => toggleNode(prev, id));
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  // Recursive render
  const renderTree = (nodes: AccountNode[]) => {
    return nodes.map(node => {
       const isGroup = node.type === 'group';
       const hasChildren = node.children && node.children.length > 0;
       
       // Simple filter logic (only visual for now, ideal would be to filter tree structure)
       if (searchTerm && !node.name.toLowerCase().includes(searchTerm.toLowerCase()) && !node.code.includes(searchTerm)) {
           // If search is active, we might want to check children matches, but for simple prototype let's just skip if no match
           // A real implementation requires filtering the tree from root down.
           // For this demo, let's keep it simple: showing all but highlighting match could be better, 
           // but let's just render standard tree for now.
       }

       return (
         <React.Fragment key={node.id}>
           <div 
             className={`flex items-center py-2 px-4 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group cursor-default
                ${node.level === 0 ? 'bg-white/[0.02]' : ''}`}
             style={{ paddingLeft: `${node.level * 20 + 16}px` }}
           >
             {/* Toggle / Icon */}
             <div className="w-6 flex items-center justify-center mr-2">
               {hasChildren ? (
                 <button 
                   onClick={(e) => { e.stopPropagation(); handleToggle(node.id); }}
                   className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
                 >
                   {node.expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                 </button>
               ) : (
                 <div className="w-4" />
               )}
             </div>

             {/* Type Icon */}
             <div className={`mr-3 ${isGroup ? 'text-yellow-500/80' : 'text-blue-400/80'}`}>
                {isGroup ? 
                    (node.expanded ? <FolderOpen size={16} /> : <Folder size={16} />) 
                    : <FileText size={16} />
                }
             </div>

             {/* Code & Name */}
             <div className="flex-1 flex items-center gap-3">
               <span className="font-mono text-xs text-gray-500 bg-white/[0.05] px-1.5 py-0.5 rounded">{node.code}</span>
               <span className={`text-sm ${isGroup ? 'font-medium text-gray-200' : 'text-gray-400'}`}>
                 {node.name}
               </span>
             </div>

             {/* Actions (Hover) */}
             <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 mr-6 transition-opacity">
                {isGroup && (
                    <button className="p-1.5 text-gray-500 hover:text-green-400 hover:bg-green-400/10 rounded">
                        <Plus size={14} />
                    </button>
                )}
                <button className="p-1.5 text-gray-500 hover:text-white hover:bg-white/10 rounded">
                    <MoreHorizontal size={14} />
                </button>
             </div>

             {/* Balance */}
             <div className="w-32 text-right font-mono text-sm">
               <span className={node.balance < 0 ? 'text-red-400' : 'text-green-400'}>
                 {formatCurrency(node.balance)}
               </span>
             </div>
           </div>
           
           {/* Render Children */}
           {hasChildren && node.expanded && (
             <div>
               {renderTree(node.children!)}
             </div>
           )}
         </React.Fragment>
       );
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-gray-200 font-sans animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="h-16 border-b border-white/[0.06] bg-[#0B0B0D]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <button 
                    onClick={onBack}
                    className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-lg font-medium text-white tracking-tight">Plan de Cuentas</h1>
                    <div className="flex items-center gap-2 text-[10px] text-gray-500">
                        <span className="uppercase tracking-wider">Finanzas</span>
                        <span>/</span>
                        <span className="uppercase tracking-wider">Contabilidad General</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] rounded-lg text-xs transition-colors">
                    <Download size={14} />
                    <span>Exportar</span>
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-200 rounded-lg text-xs transition-colors">
                    <Plus size={14} />
                    <span>Nueva Cuenta</span>
                </button>
            </div>
        </div>

        {/* Toolbar */}
        <div className="py-4 px-6 flex items-center justify-between">
            <div className="relative w-96 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={16} />
                <input 
                    type="text" 
                    placeholder="Buscar cuenta por código o nombre..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-[#121215] border border-white/[0.06] rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-500/40 transition-colors"
                />
            </div>
            
            <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/[0.05] rounded-lg text-gray-400 hover:text-white transition-colors">
                    <Filter size={18} />
                </button>
                <div className="h-4 w-px bg-white/10 mx-1"></div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-green-500/20 border border-green-500/50"></span>
                    <span>Ejercicio 2025 (Abierto)</span>
                </div>
            </div>
        </div>

        {/* Tree Table Header */}
        <div className="mx-6 border border-white/[0.06] rounded-t-xl bg-[#121215] flex items-center py-2 px-4 text-[10px] font-mono uppercase tracking-widest text-gray-500">
            <div className="w-6 mr-2"></div> {/* Spacer for chevron */}
            <div className="mr-3 w-4"></div> {/* Spacer for icon */}
            <div className="flex-1">Cuenta</div>
            <div className="w-32 text-right">Saldo Actual</div>
        </div>

        {/* Tree Table Body */}
        <div className="mx-6 mb-10 border-x border-b border-white/[0.06] rounded-b-xl bg-[#0E0E10] overflow-hidden min-h-[500px]">
            {renderTree(data)}
        </div>
    </div>
  );
};
