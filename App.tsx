import React, { useEffect, useState, useMemo } from 'react';
import { TopBar } from './components/TopBar';
import { Section } from './components/Section';
import { APP_DATA } from './constants';
import { Sparkles, Command, Frown } from 'lucide-react';
import { PlanDeCuentasPage } from './pages/PlanDeCuentasPage';

const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<string>('All');
  const [currentView, setCurrentView] = useState<'launcher' | 'plan-de-cuentas'>('launcher');

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Filter Logic
  const filteredData = useMemo(() => {
    if (!searchQuery) return APP_DATA;

    const lowerQuery = searchQuery.toLowerCase();

    return APP_DATA.map(group => {
      // Check if group title matches
      const groupTitleMatch = group.title.toLowerCase().includes(lowerQuery);

      // Filter sections
      const filteredSections = group.sections.map(section => {
        // Check section title
        const sectionTitleMatch = section.title.toLowerCase().includes(lowerQuery);
        
        // Filter items
        const filteredItems = section.items.filter(item => 
           item.label.toLowerCase().includes(lowerQuery) || 
           item.subLabel?.toLowerCase().includes(lowerQuery)
        );

        if (sectionTitleMatch || groupTitleMatch) {
            return {
                ...section,
                items: sectionTitleMatch || groupTitleMatch ? section.items : filteredItems
            };
        }

        return {
            ...section,
            items: filteredItems
        };
      }).filter(section => section.items.length > 0);

      return {
        ...group,
        sections: filteredSections
      };
    }).filter(group => group.sections.length > 0);
  }, [searchQuery]);

  // Navigation Logic
  const handleAppClick = (appId: string) => {
    if (appId === 'gl-1') {
        setCurrentView('plan-de-cuentas');
    } else {
        console.log(`Navigation not implemented for ${appId}`);
    }
  };

  // Scroll to section handler
  const scrollToSection = (title: string) => {
    setActiveTab(title);
    const element = document.getElementById(`group-${title}`);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (currentView === 'plan-de-cuentas') {
      return <PlanDeCuentasPage onBack={() => setCurrentView('launcher')} />;
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-gray-200 font-sans selection:bg-purple-500/30 selection:text-white overflow-x-hidden relative">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[150px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[20%] h-[20%] rounded-full bg-blue-900/10 blur-[150px]"></div>
        <div className="absolute top-[40%] left-[-5%] w-[20%] h-[20%] rounded-full bg-gray-800/10 blur-[120px]"></div>
      </div>

      <TopBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main 
        className={`relative z-10 pt-24 px-4 sm:px-8 max-w-[1920px] mx-auto pb-24 transition-all duration-1000 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Hero / Header */}
        <div className="mb-10 flex flex-col md:flex-row items-end justify-between gap-6 border-b border-white/[0.05] pb-6">
            <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-light tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
                  Enterprise OS
                </h1>
                <p className="text-gray-500 text-sm font-light tracking-wide max-w-lg">
                  Sistema de Gestión Integral &bull; v2.5.0
                </p>
            </div>
            
            {/* Quick Navigation Pills */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-2 no-scrollbar mask-linear-fade">
                {APP_DATA.map((group) => (
                    <button 
                        key={group.title}
                        onClick={() => scrollToSection(group.title)}
                        className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${
                            activeTab === group.title 
                            ? 'bg-white text-black border-white' 
                            : 'bg-white/[0.03] text-gray-400 border-white/[0.05] hover:bg-white/[0.08] hover:text-white'
                        }`}
                    >
                        {group.title}
                    </button>
                ))}
            </div>
        </div>

        {/* Content Area */}
        {filteredData.length > 0 ? (
            <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6 mx-auto">
            {filteredData.map((group) => (
                <div key={group.title} id={`group-${group.title}`}>
                    <Section group={group} onAppClick={handleAppClick} />
                </div>
            ))}
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-600">
                <div className="w-16 h-16 bg-white/[0.02] rounded-full flex items-center justify-center mb-4">
                    <Frown size={32} strokeWidth={1} />
                </div>
                <h3 className="text-lg font-light text-gray-400">No se encontraron resultados</h3>
                <p className="text-sm">Intenta buscar por nombre de reporte, transacción o código.</p>
            </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50 flex items-center gap-4">
         <div className="hidden md:flex items-center px-4 py-2 bg-[#16161A]/80 backdrop-blur-md rounded-full border border-white/[0.08] text-xs text-gray-400 shadow-lg">
            <Command size={12} className="mr-2" />
            <span className="tracking-widest">CMD + K</span>
         </div>
         <button className="h-14 w-14 rounded-full bg-gradient-to-br from-white to-gray-200 text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center hover:scale-110 hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-all duration-300">
           <Sparkles size={24} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};

export default App;
