import { motion } from 'motion/react';
import { Volume2, FileText, ArrowRight, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SOP() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl">
      <header className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <div className="text-[10px] font-mono text-[var(--color-primary-teal)] tracking-widest uppercase mb-2">Procedural Translation</div>
          <h1 className="font-editorial text-4xl md:text-5xl text-white mb-2 uppercase tracking-wide">Your Process</h1>
          <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
            Translated from research literature into field-ready instructions.
          </p>
        </div>
        
        <div className="hidden sm:flex gap-2 font-mono text-[10px] uppercase tracking-widest">
           <button className="px-3 py-1 bg-white text-black rounded font-bold">English</button>
           <button className="px-3 py-1 bg-white/5 text-white/50 rounded hover:bg-white/10 transition-colors">हिन्दी</button>
           <button className="px-3 py-1 bg-white/5 text-white/50 rounded hover:bg-white/10 transition-colors">मराठी</button>
        </div>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 mb-8 relative overflow-hidden">
         {/* Background graphic */}
         <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
           <FileText size={300} />
         </div>

         <div className="relative z-10">
           <div className="flex justify-between items-center mb-10">
             <h2 className="text-sm font-mono text-white tracking-widest uppercase border-l-2 border-[var(--color-primary-teal)] pl-3">Standard Operating Procedure</h2>
             <button className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary-teal)]/20 text-[var(--color-primary-teal)] text-xs font-mono tracking-widest uppercase font-bold rounded-lg hover:bg-[var(--color-primary-teal)]/30 transition-colors border border-[var(--color-primary-teal)]/30">
               <Volume2 size={16} /> PLAY SOP
             </button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             
             {/* Requirements */}
             <div className="md:col-span-1 space-y-6">
                <div>
                  <h3 className="text-[10px] font-mono text-white/40 tracking-widest uppercase mb-4 font-bold">What you need</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm font-functional text-white/80">
                      <CheckSquare size={16} className="text-white/30 shrink-0 mt-0.5" />
                      <span>Rice husk (dried)</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm font-functional text-white/80">
                      <CheckSquare size={16} className="text-white/30 shrink-0 mt-0.5" />
                      <span>Basic Kiln (Capable of 200°C)</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm font-functional text-white/80">
                      <CheckSquare size={16} className="text-white/30 shrink-0 mt-0.5" />
                      <span>Mild acidic washing solution (1M HCl or equivalent)</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm font-functional text-white/80">
                      <CheckSquare size={16} className="text-white/30 shrink-0 mt-0.5" />
                      <span>Clean water for rinsing</span>
                    </li>
                  </ul>
                </div>
             </div>

             {/* Steps */}
             <div className="md:col-span-2">
                <h3 className="text-[10px] font-mono text-white/40 tracking-widest uppercase mb-4 font-bold">What to do</h3>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="text-sm font-mono text-[var(--color-primary-teal)] font-bold">01</div>
                    <div>
                      <div className="font-bold text-white text-sm mb-1 uppercase tracking-wide">Preparation</div>
                      <p className="text-sm font-functional text-white/70 leading-relaxed">
                        Ensure the rice husk is free of large foreign materials. Wash with clean water to remove dirt, then allow it to dry completely.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="text-sm font-mono text-[var(--color-primary-teal)] font-bold">02</div>
                    <div>
                      <div className="font-bold text-white text-sm mb-1 uppercase tracking-wide">Acid Pre-treatment</div>
                      <p className="text-sm font-functional text-white/70 leading-relaxed">
                        Soak the dried husk in the mild acidic solution for 2 hours at room temperature. This removes metallic impurities that lower silica purity.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="text-sm font-mono text-[var(--color-primary-teal)] font-bold">03</div>
                    <div>
                      <div className="font-bold text-white text-sm mb-1 uppercase tracking-wide">Thermal Processing</div>
                      <p className="text-sm font-functional text-white/70 leading-relaxed">
                        Rinse and dry the treated husk. Place it in the basic kiln. Slowly raise the temperature to 200°C and maintain it for exactly 40 minutes to burn off organic matter without crystallizing the silica.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="text-sm font-mono text-[var(--color-primary-teal)] font-bold">04</div>
                    <div>
                      <div className="font-bold text-white text-sm mb-1 uppercase tracking-wide">Cooling & Collection</div>
                      <p className="text-sm font-functional text-white/70 leading-relaxed">
                        Allow the resulting white ash to cool naturally inside the kiln. The resulting material is high-purity amorphous silica.
                      </p>
                    </div>
                  </div>
                </div>
             </div>

           </div>
         </div>
      </div>

      <div className="flex justify-between items-center">
         <div className="text-[10px] font-mono text-[var(--color-accent-gold)] uppercase tracking-widest bg-[var(--color-accent-gold)]/10 px-3 py-1.5 rounded border border-[var(--color-accent-gold)]/20 inline-block">
           RESEARCH-INFORMED PROCEDURAL TRANSLATION ONLY
         </div>
         <button 
           onClick={() => navigate('/app/impact')}
           className="px-6 py-3 bg-white text-[var(--color-primary-navy)] font-mono text-xs font-bold tracking-widest uppercase hover:bg-white/90 transition-colors flex items-center gap-3"
         >
           EVALUATE ECONOMICS <ArrowRight size={16} />
         </button>
      </div>

    </div>
  );
}
