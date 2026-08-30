import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusSquare, 
  Network, 
  Settings2, 
  FileText, 
  LineChart, 
  Search, 
  Globe2, 
  Database,
  Activity,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export default function AppLayout() {
  const [demoMode, setDemoMode] = useState(false);
  const navigate = useNavigate();

  const navItems = [

    { name: 'Overview', path: '/app', icon: LayoutDashboard, exact: true },
    { name: 'New Analysis', path: '/app/analysis', icon: PlusSquare },
    { name: 'Pathways', path: '/app/pathways', icon: Network },
    { name: 'Fidelity', path: '/app/fidelity', icon: Settings2 },
    { name: 'SOP', path: '/app/sop', icon: FileText },
    { name: 'Field Evidence', path: '/app/evidence', icon: LineChart },
    { name: 'Knowledge Graph', path: '/app/knowledge', icon: Database },
    { name: 'Impact', path: '/app/impact', icon: Globe2 },
    { name: 'Matches', path: '/app/matches', icon: Search },
  ];

  return (
    <div className="flex h-screen bg-[var(--color-primary-navy)] text-white overflow-hidden font-functional selection:bg-[var(--color-primary-teal)] selection:text-white">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-[var(--color-primary-charcoal)] flex flex-col z-20">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-6 h-6 border-2 border-white flex items-center justify-center relative overflow-hidden group">
              <Network size={14} className="text-white group-hover:text-[var(--color-primary-teal)] transition-colors absolute" strokeWidth={2} />
            </div>
            <span className="font-bold tracking-[0.2em] text-sm leading-none">CIRCULENS</span>
          </div>
          <div className="text-[9px] font-mono uppercase tracking-widest text-white/50 leading-tight">
            AI POWERED WASTE VALORIZATION INTELLIGENCE
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-mono uppercase tracking-widest transition-all",
                isActive 
                  ? "bg-white/10 text-white border-l-2 border-[var(--color-primary-teal)]" 
                  : "text-white/50 hover:bg-white/5 hover:text-white border-l-2 border-transparent"
              )}
            >
              <item.icon size={16} className="shrink-0" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Global AI Status */}
        <div className="p-6 border-t border-white/10 bg-[var(--color-primary-charcoal)]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-[var(--color-primary-teal)] animate-pulse" />
            <div className="text-[10px] font-mono tracking-widest uppercase text-white font-bold">CIRCULENS ENGINE</div>
          </div>
          <div className="space-y-2 text-[9px] font-mono uppercase tracking-widest text-white/40">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5"><Activity size={10}/> REASONING</span>
              <span className="text-[var(--color-primary-teal)]">ONLINE</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5"><Database size={10}/> KNOWLEDGE GRAPH</span>
              <span className="text-[var(--color-primary-teal)]">ONLINE</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5"><Settings2 size={10}/> FIDELITY</span>
              <span className="text-[var(--color-primary-teal)]">ONLINE</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1.5"><ShieldCheck size={10}/> SAFETY</span>
              <span className="text-[var(--color-primary-teal)]">ONLINE</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-white/10 bg-[var(--color-primary-charcoal)]/80 backdrop-blur-sm flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-8 h-8 rounded hover:bg-white/10 text-white/50 hover:text-white transition-colors border border-transparent hover:border-white/10"
              title="Go Back"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="text-[10px] font-mono tracking-widest uppercase text-white/50 bg-white/5 px-2 py-1 rounded border border-white/10">
              SOFTWARE-ONLY RESEARCH SYSTEM
            </div>
            <div className="text-[10px] font-mono tracking-widest uppercase text-white/30 hidden sm:block">
              Physical infrastructure required: ₹0
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer group">
              <span className="text-[10px] font-mono tracking-widest uppercase text-white/50 group-hover:text-white transition-colors">DEMO MODE</span>
              <div className="relative">
                <input type="checkbox" className="sr-only" checked={demoMode} onChange={() => setDemoMode(!demoMode)} />
                <div className={cn("block w-8 h-4 rounded-full transition-colors", demoMode ? "bg-[var(--color-primary-teal)]" : "bg-white/20")}></div>
                <div className={cn("absolute left-1 top-1 bg-white w-2 h-2 rounded-full transition-transform", demoMode ? "transform translate-x-4" : "")}></div>
              </div>
            </label>
            <div className="w-px h-4 bg-white/20" />
            <div className="text-right">
              <div className="text-[10px] font-mono tracking-widest uppercase text-white/80 font-bold">AAVISHKAR 2026–27</div>
              <div className="text-[9px] font-mono tracking-widest uppercase text-[var(--color-accent-gold)]">CIRCULAR CHEM LAB</div>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto relative">
           {/* Subtle Grid Background for internal app */}
           <div className="absolute inset-0 z-0 bg-grid-pattern opacity-10 pointer-events-none fixed" />
           
           <div className="relative z-10 p-8 lg:p-12 max-w-7xl mx-auto">
             <Outlet context={{ demoMode }} />
           </div>
        </div>
      </main>

    </div>
  );
}
