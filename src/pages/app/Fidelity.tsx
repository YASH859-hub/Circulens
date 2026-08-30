import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, Check, X, ShieldAlert, ArrowRight } from 'lucide-react';

export default function Fidelity() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl">
      <header className="mb-12 border-b border-white/10 pb-6">
        <div className="text-[10px] font-mono text-[var(--color-primary-teal)] tracking-widest uppercase mb-2">Pathway: Silica-Rich Material Recovery</div>
        <h1 className="font-editorial text-4xl md:text-5xl text-white mb-2 uppercase tracking-wide">Can Your Equipment Do The Job?</h1>
        <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
          Constraint-verified functional substitution.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        
        {/* Substitution Check */}
        <div>
           <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-[var(--color-primary-teal)] pl-3">Equipment Substitution</h2>
           
           <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                 <div className="md:border-r border-white/10 md:pr-6">
                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">PUBLISHED METHOD</div>
                    <div className="text-lg font-editorial text-white mb-4">Laboratory Furnace</div>
                    <div className="text-[10px] font-mono text-[var(--color-accent-gold)] uppercase tracking-widest mb-1">REQUIRED FUNCTION</div>
                    <div className="text-xs font-functional text-white/80 border-l border-white/20 pl-2">Maintain 150–200°C for 40 minutes</div>
                 </div>
                 
                 <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[var(--color-primary-charcoal)] border border-white/10 rounded-full items-center justify-center z-10 text-white/40">
                   <ArrowRight size={14} />
                 </div>

                 <div className="md:pl-6">
                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">AVAILABLE EQUIPMENT</div>
                    <div className="text-lg font-editorial text-white mb-4">Basic Kiln</div>
                    <div className="text-[10px] font-mono text-[var(--color-primary-teal)] uppercase tracking-widest mb-1">AI DETERMINATION</div>
                    <div className="text-xs font-functional font-bold text-white border-l border-[var(--color-primary-teal)] pl-2">FUNCTIONALLY EQUIVALENT</div>
                 </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                 <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-4">Constraint Check</div>
                 <div className="space-y-3">
                   <div className="flex justify-between items-center text-xs font-functional">
                     <span className="text-white/70">Temperature capacity</span>
                     <Check size={14} className="text-[var(--color-primary-teal)]" />
                   </div>
                   <div className="flex justify-between items-center text-xs font-functional">
                     <span className="text-white/70">Duration sustain</span>
                     <Check size={14} className="text-[var(--color-primary-teal)]" />
                   </div>
                   <div className="flex justify-between items-center text-xs font-functional">
                     <span className="text-white/70">Required chemical role</span>
                     <Check size={14} className="text-[var(--color-primary-teal)]" />
                   </div>
                   <div className="flex justify-between items-center text-xs font-functional pt-2 border-t border-white/5">
                     <span className="text-white/40 font-mono tracking-widest uppercase text-[9px]">DEVIATION</span>
                     <span className="text-white font-bold">Low</span>
                   </div>
                 </div>
              </div>
           </div>
           
           <div className="bg-[var(--color-primary-teal)]/10 border border-[var(--color-primary-teal)]/30 rounded-xl p-4 flex items-center justify-center">
             <span className="font-mono text-xs font-bold text-[var(--color-primary-teal)] tracking-widest uppercase">SUBSTITUTION ACCEPTED</span>
           </div>
        </div>

        {/* Scoring Modules */}
        <div className="space-y-8">
           
           {/* Fidelity Score */}
           <div>
             <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-white pl-3">Simplification Fidelity</h2>
             <div className="bg-[var(--color-primary-charcoal)] border border-white/10 rounded-xl p-6">
                <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-6">
                  <div>
                    <div className="font-editorial text-7xl text-white leading-none mb-2">86<span className="text-3xl text-white/30 font-functional">/100</span></div>
                    <div className="text-[10px] font-mono text-[var(--color-primary-teal)] tracking-widest uppercase font-bold">HIGH FIDELITY</div>
                  </div>
                  <div className="text-right max-w-[150px]">
                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">Why this score?</div>
                    <div className="text-[10px] font-functional text-white/60 leading-tight">
                      Remains close to documented pathway while substituting lab equipment.
                    </div>
                  </div>
                </div>

                <div className="font-mono text-[10px] tracking-widest uppercase text-white/50 space-y-2">
                  <div className="flex justify-between"><span>Temperature deviation</span><span>04</span></div>
                  <div className="flex justify-between"><span>Duration deviation</span><span>02</span></div>
                  <div className="flex justify-between"><span>Equipment deviation</span><span>05</span></div>
                  <div className="flex justify-between"><span>Reagent deviation</span><span>00</span></div>
                  <div className="flex justify-between"><span>Process deviation</span><span>03</span></div>
                  <div className="flex justify-between pt-2 border-t border-white/10 text-white">
                    <span>Cumulative deviation</span><span>14</span>
                  </div>
                </div>
             </div>
           </div>

           {/* Safety Gate */}
           <div>
             <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-[var(--color-accent-gold)] pl-3">Safety Gate</h2>
             <div className="bg-[var(--color-primary-charcoal)] border border-white/10 rounded-xl p-6 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary-teal)]/10 border border-[var(--color-primary-teal)]/30 flex items-center justify-center shrink-0">
                  <ShieldAlert size={20} className="text-[var(--color-primary-teal)]" />
                </div>
                <div className="flex-1">
                   <div className="text-lg font-editorial text-white mb-4">CPCB HAZARD CATEGORY: <span className="text-[var(--color-primary-teal)]">CLEAR</span></div>
                   
                   <div className="grid grid-cols-2 gap-4 font-mono text-[9px] tracking-widest uppercase text-white/60">
                     <div>
                       <div className="text-white/30 mb-0.5">HAZARD HANDLING</div>
                       <div className="text-white">CLEAR</div>
                     </div>
                     <div>
                       <div className="text-white/30 mb-0.5">AUTHORISED HANDLING</div>
                       <div className="text-white">NOT REQUIRED</div>
                     </div>
                     <div>
                       <div className="text-white/30 mb-0.5">PROCESS DEVIATION</div>
                       <div className="text-white">LOW</div>
                     </div>
                     <div>
                       <div className="text-white/30 mb-0.5">HUMAN REVIEW</div>
                       <div className="text-[var(--color-accent-gold)]">RECOMMENDED</div>
                     </div>
                   </div>
                </div>
             </div>
           </div>

        </div>

      </div>

      <div className="flex justify-between items-center border-t border-white/10 pt-8">
         <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest max-w-sm">
           Research-informed recommendation. Industrial deployment requires appropriate expert validation.
         </div>
         <button 
           onClick={() => navigate('/app/sop')}
           className="px-6 py-3 bg-white text-[var(--color-primary-navy)] font-mono text-xs font-bold tracking-widest uppercase hover:bg-[var(--color-primary-teal)] hover:text-white transition-colors flex items-center gap-3"
         >
           GENERATE SOP <ArrowRight size={16} />
         </button>
      </div>
    </div>
  );
}
