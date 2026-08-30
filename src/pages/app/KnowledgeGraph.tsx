import { Network, Search, Database, FileText, ArrowRight } from 'lucide-react';

export default function KnowledgeGraph() {
  return (
    <div className="max-w-6xl">
      <header className="mb-12 border-b border-white/10 pb-6">
        <h1 className="font-editorial text-4xl md:text-5xl text-white mb-2 uppercase tracking-wide">Process Knowledge Graph</h1>
        <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
          Mapping verified chemical parameters and operational constraints.
        </p>
      </header>

      {/* Graph Visualizer representation */}
      <div className="mb-16 bg-[var(--color-primary-charcoal)] border border-white/10 rounded-2xl p-8 relative overflow-hidden h-[400px] flex flex-col justify-center">
         <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
         
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto w-full">
            {/* Node 1 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border-2 border-white/20 bg-white/5 flex items-center justify-center text-white/50 mb-3 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                <Database size={24} />
              </div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-white font-bold">RAW MATERIAL</div>
            </div>

            <div className="hidden md:block flex-1 h-px bg-white/20 mx-4 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30"><ArrowRight size={14}/></div>
            </div>

            {/* Node 2 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border-2 border-[var(--color-accent-gold)]/50 bg-[var(--color-accent-gold)]/10 flex items-center justify-center text-[var(--color-accent-gold)] mb-3 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                <FileText size={24} />
              </div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[var(--color-accent-gold)] font-bold">PRE-TREATMENT</div>
            </div>

            <div className="hidden md:block flex-1 h-px bg-[var(--color-primary-teal)]/30 mx-4 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[var(--color-primary-teal)]/50"><ArrowRight size={14}/></div>
            </div>

            {/* Node 3 (Focus) */}
            <div className="flex flex-col items-center relative">
              {/* Tooltip/Constraint Box attached to Heating */}
              <div className="absolute bottom-full mb-4 w-48 bg-white/10 backdrop-blur-md border border-[var(--color-primary-teal)]/50 rounded-lg p-3 shadow-lg">
                <div className="text-[9px] font-mono uppercase tracking-widest text-[var(--color-primary-teal)] mb-1 font-bold">CONSTRAINTS</div>
                <div className="text-xs font-functional text-white/90">Required: 150–200°C</div>
                <div className="text-xs font-functional text-white/90">Duration: 40 min</div>
                <div className="text-xs font-functional text-white/50 mt-1">Role: Load-bearing</div>
              </div>
              <div className="w-16 h-16 rounded-full border-2 border-[var(--color-primary-teal)] bg-[var(--color-primary-teal)]/20 flex items-center justify-center text-[var(--color-primary-teal)] mb-3 shadow-[0_0_30px_rgba(16,185,129,0.3)] relative">
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--color-primary-teal)] rounded-full animate-ping" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--color-primary-teal)] rounded-full" />
                <Network size={24} />
              </div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-white font-bold">HEATING</div>
            </div>

            <div className="hidden md:block flex-1 h-px bg-white/20 mx-4 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30"><ArrowRight size={14}/></div>
            </div>

            {/* Node 4 */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border-2 border-white/20 bg-white/5 flex items-center justify-center text-white/50 mb-3 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                <Database size={24} />
              </div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-white font-bold">RECOVERY</div>
            </div>
         </div>
      </div>

      {/* Pathway Library */}
      <div>
        <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-white pl-3">Pathway Library</h2>
        
        <div className="bg-[var(--color-primary-charcoal)] border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-white/10 flex gap-4 bg-white/5">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-primary-charcoal)] border border-white/20 rounded-md text-xs font-mono text-white/50 w-64">
              <Search size={14} /> Search nodes...
            </div>
            <button className="px-3 py-1.5 bg-transparent border border-white/20 rounded-md text-xs font-mono text-white/50 hover:text-white transition-colors uppercase tracking-widest">Filters</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="p-4 text-[10px] font-mono text-white/40 uppercase tracking-widest font-normal">Source Waste</th>
                  <th className="p-4 text-[10px] font-mono text-white/40 uppercase tracking-widest font-normal">Target Material</th>
                  <th className="p-4 text-[10px] font-mono text-white/40 uppercase tracking-widest font-normal">Base Fidelity</th>
                  <th className="p-4 text-[10px] font-mono text-white/40 uppercase tracking-widest font-normal">Validation Status</th>
                  <th className="p-4 text-[10px] font-mono text-white/40 uppercase tracking-widest font-normal">Citations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { w: 'Rice Husk', t: 'Biochar', f: '82', v: 'Verified', c: '3 papers' },
                  { w: 'Dairy Whey', t: 'Biogas', f: '91', v: 'Industrial Scale', c: '12 papers' },
                  { w: 'Sawdust', t: 'Particleboard', f: '88', v: 'Verified', c: '5 papers' },
                  { w: 'Textile Residue', t: 'Construction Material', f: '64', v: 'Pilot Phase', c: '2 papers' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="p-4 text-sm font-functional text-white/90">{row.w}</td>
                    <td className="p-4 text-sm font-functional text-[var(--color-primary-teal)]">{row.t}</td>
                    <td className="p-4 text-sm font-mono text-white/70">{row.f}</td>
                    <td className="p-4 text-xs font-functional text-white/50">
                      <span className="px-2 py-1 bg-white/5 rounded border border-white/10 inline-block">{row.v}</span>
                    </td>
                    <td className="p-4 text-xs font-functional text-[var(--color-accent-gold)]">{row.c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
