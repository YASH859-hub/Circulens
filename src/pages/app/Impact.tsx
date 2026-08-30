import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { IndianRupee, ArrowDown, ExternalLink, ArrowRight } from 'lucide-react';

export default function Impact() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl">
      <header className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <h1 className="font-editorial text-4xl md:text-5xl text-white mb-2 uppercase tracking-wide">Does It Make Economic Sense?</h1>
          <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
            Comparing circular pathway economics against current disposal baseline.
          </p>
        </div>
        <div className="hidden sm:block text-[10px] font-mono text-[var(--color-accent-gold)] uppercase tracking-widest border border-[var(--color-accent-gold)]/30 px-3 py-1.5 rounded bg-[var(--color-accent-gold)]/5">
          DEMO ESTIMATES
        </div>
      </header>

      {/* Cost-Benefit Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        
        {/* Baseline */}
        <div className="bg-[var(--color-primary-charcoal)] border border-white/10 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ArrowDown size={80} />
          </div>
          <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-6">BASELINE</div>
          <h2 className="font-editorial text-3xl text-white mb-6">CURRENT DISPOSAL</h2>
          
          <div className="space-y-4">
            <div>
              <div className="text-xs font-functional text-white/60 mb-1">Estimated disposal cost</div>
              <div className="text-3xl font-mono text-red-400 flex items-center gap-2">
                <IndianRupee size={24} /> 2,400 <span className="text-sm text-white/40">/ week</span>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 text-xs font-functional text-white/40">
              Costs associated with transport, dumping fees, or fuel penalties.
            </div>
          </div>
        </div>

        {/* Circular Pathway */}
        <div className="bg-[var(--color-primary-charcoal)] border border-[var(--color-primary-teal)]/30 rounded-2xl p-8 relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.05)]">
          <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-primary-teal)]" />
          <div className="text-[10px] font-mono text-[var(--color-primary-teal)] uppercase tracking-widest mb-6 font-bold">CIRCULAR PATHWAY</div>
          <h2 className="font-editorial text-3xl text-white mb-6">SILICA RECOVERY</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <div className="text-xs font-functional text-white/60">Estimated processing cost</div>
              <div className="text-lg font-mono text-red-400 flex items-center gap-1">
                -<IndianRupee size={16} /> 800
              </div>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <div className="text-xs font-functional text-white/60">Potential self-use / trade value</div>
              <div className="text-lg font-mono text-[var(--color-primary-teal)] flex items-center gap-1">
                +<IndianRupee size={16} /> 4,500
              </div>
            </div>
            <div className="flex justify-between items-end pt-2">
              <div className="text-xs font-functional text-white font-bold uppercase tracking-wide">Estimated net benefit</div>
              <div className="text-3xl font-mono text-[var(--color-primary-teal)] flex items-center gap-2 font-bold">
                <IndianRupee size={24} /> 3,700 <span className="text-sm text-white/40 font-normal">/ week</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Evidence & Citations */}
      <div className="mb-16">
        <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-[var(--color-accent-gold)] pl-3">Why does the system believe this?</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
           {[
             { src: 'CSIR / Research Source', type: 'Scientific Literature', strength: 'Strong', demo: true },
             { src: 'CPCB / Regulatory Source', type: 'Hazard Guidelines', strength: 'Verified', demo: true },
             { src: 'MoEFCC / Government Source', type: 'Policy Framework', strength: 'Verified', demo: true },
           ].map((cit, i) => (
             <div key={i} className="p-5 border border-white/10 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
               <div className="flex justify-between items-start mb-4">
                 <div className="text-[10px] font-mono text-[var(--color-accent-gold)] uppercase tracking-widest bg-[var(--color-accent-gold)]/10 px-2 py-0.5 rounded">{cit.type}</div>
                 <ExternalLink size={14} className="text-white/30 group-hover:text-white transition-colors" />
               </div>
               <div className="font-functional text-sm text-white mb-2">{cit.src}</div>
               <div className="flex items-center gap-4 text-[10px] font-mono text-white/50 uppercase tracking-widest">
                 <span>Strength: {cit.strength}</span>
                 {cit.demo && <span className="text-white/20">Demo Source</span>}
               </div>
             </div>
           ))}
        </div>
      </div>

      <div className="flex justify-end pt-8 border-t border-white/10">
         <button 
           onClick={() => navigate('/app/evidence')}
           className="px-6 py-3 bg-white text-[var(--color-primary-navy)] font-mono text-xs font-bold tracking-widest uppercase hover:bg-white/90 transition-colors flex items-center gap-3"
         >
           VIEW FIELD EVIDENCE <ArrowRight size={16} />
         </button>
      </div>

    </div>
  );
}
