import { Network, Search, MapPin } from 'lucide-react';

export default function Matches() {
  return (
    <div className="max-w-6xl">
      <header className="mb-12 border-b border-white/10 pb-6">
        <div className="text-[10px] font-mono text-[var(--color-accent-gold)] tracking-widest uppercase mb-2">Optional Downstream Module</div>
        <h1 className="font-editorial text-4xl md:text-5xl text-white mb-2 uppercase tracking-wide">Circular Matches</h1>
        <p className="text-xs font-mono text-white/50 tracking-widest uppercase max-w-2xl">
          Now that a pathway has been identified, discover potential external users or industrial partners.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Self-use First */}
        <div className="lg:col-span-1">
          <div className="bg-[var(--color-primary-teal)]/10 border border-[var(--color-primary-teal)]/30 rounded-2xl p-6 mb-6">
             <div className="text-[10px] font-mono text-[var(--color-primary-teal)] uppercase tracking-widest mb-4 font-bold flex items-center justify-between">
               <span>SELF-USE FIRST</span>
               <span className="w-2 h-2 rounded-full bg-[var(--color-primary-teal)] animate-pulse"/>
             </div>
             <h3 className="font-editorial text-2xl text-white mb-2">Internal Processing</h3>
             <p className="text-sm font-functional text-white/70 mb-4">
               Based on your equipment profile, you can process this waste stream internally without requiring an external buyer.
             </p>
             <div className="flex items-center gap-2 text-xs font-mono text-white font-bold bg-[var(--color-primary-charcoal)] px-3 py-2 rounded-lg border border-[var(--color-primary-teal)]/20 w-fit">
               <span className="text-[var(--color-primary-teal)]">✓</span> POSSIBLE
             </div>
          </div>
          
          <div className="p-4 border border-white/10 bg-white/5 rounded-xl text-xs font-functional text-white/50 leading-relaxed">
            The system determines what the waste can become, prioritizing internal circularity to reduce transport emissions and logistical dependencies.
          </div>
        </div>

        {/* External Matches */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-white pl-3 flex items-center justify-between">
            <span>Potential External Uses</span>
            <span className="text-white/40">03 FOUND</span>
          </h2>
          
          <div className="space-y-4">
            {[
              { name: 'Demo Material Processor', dist: '12 km', comp: '91%', highlight: true },
              { name: 'Demo Bioenergy Unit', dist: '25 km', comp: '75%', highlight: false },
              { name: 'Demo Regional Aggregator', dist: '38 km', comp: '60%', highlight: false },
            ].map((match, i) => (
              <div key={i} className={`p-6 bg-[var(--color-primary-charcoal)] border ${match.highlight ? 'border-[var(--color-accent-gold)]/30 shadow-[0_0_15px_rgba(212,175,55,0.05)]' : 'border-white/10 hover:border-white/20 transition-colors'} rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4`}>
                <div>
                  {match.highlight && <div className="text-[9px] font-mono text-[var(--color-accent-gold)] uppercase tracking-widest mb-1 font-bold">BEST MATCH</div>}
                  <h3 className="font-editorial text-xl text-white mb-1">{match.name}</h3>
                  <div className="flex items-center gap-4 text-xs font-mono text-white/50 uppercase tracking-widest">
                    <span className="flex items-center gap-1"><MapPin size={12}/> {match.dist}</span>
                    <span>Industrial Cluster B</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">Compatibility</div>
                    <div className={`text-lg font-mono ${match.highlight ? 'text-[var(--color-primary-teal)] font-bold' : 'text-white/80'}`}>{match.comp}</div>
                  </div>
                  <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors">
                    <Search size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
