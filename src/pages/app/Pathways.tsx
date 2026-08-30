import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, ArrowRight, Network } from 'lucide-react';

export default function Pathways() {
  const navigate = useNavigate();

  const pathways = [
    {
      id: '01',
      title: 'Silica-Rich Material Recovery',
      fidelity: 86,
      evidence: 'Strong',
      desc: 'Extraction of high-purity biogenic silica using thermal treatment.',
      status: 'Recommended'
    },
    {
      id: '02',
      title: 'Biochar',
      fidelity: 74,
      evidence: 'Moderate',
      desc: 'Pyrolysis for soil amendment application.',
      status: 'Possible'
    },
    {
      id: '03',
      title: 'Composite Material Filler',
      fidelity: 62,
      evidence: 'Moderate',
      desc: 'Direct incorporation into building materials.',
      status: 'Sub-optimal'
    }
  ];

  return (
    <div className="max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Waste Profile Fingerprint */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <h2 className="text-sm font-mono text-white/50 tracking-widest uppercase mb-4">Waste Profile</h2>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
              <div className="absolute -right-10 -top-10 opacity-5">
                <Fingerprint size={160} />
              </div>
              
              <div className="relative z-10 space-y-6">
                <div>
                  <h3 className="font-editorial text-3xl text-white leading-none mb-1">RICE HUSK</h3>
                  <div className="text-lg font-functional text-[var(--color-primary-teal)]">500 KG / WEEK</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">CLASS</div>
                    <div className="text-sm font-functional text-white border-b border-white/10 pb-2">Agricultural Biomass</div>
                  </div>
                  <div>
                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">CURRENT ROUTE</div>
                    <div className="text-sm font-functional text-white border-b border-white/10 pb-2">Low-value fuel use</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">PATHWAYS FOUND</div>
                      <div className="text-lg font-functional text-white">04</div>
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">DATA CONFIDENCE</div>
                      <div className="text-lg font-functional text-white">78%</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 mt-4 border-t border-white/10">
                  <div className="inline-flex items-center gap-2 px-2 py-1 bg-[var(--color-primary-teal)]/10 text-[var(--color-primary-teal)] rounded text-[9px] font-mono uppercase tracking-widest border border-[var(--color-primary-teal)]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-teal)] animate-pulse"/> ANALYSIS COMPLETE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Discovered Pathways */}
        <div className="lg:col-span-2">
          <header className="mb-8">
            <h1 className="font-editorial text-4xl text-white mb-2 uppercase tracking-wide">Discovered Pathways</h1>
            <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
              Ranked by fidelity to scientifically verified chemical processes.
            </p>
          </header>

          <div className="space-y-6">
            {pathways.map((p, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={p.id}
                className="group bg-[var(--color-primary-charcoal)] border border-white/10 rounded-2xl p-6 md:p-8 hover:border-white/30 transition-colors relative overflow-hidden"
              >
                <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-xs font-mono text-white/30 tracking-widest">{p.id}</span>
                      <span className={`text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded border ${
                        p.status === 'Recommended' ? 'bg-[var(--color-primary-teal)]/10 text-[var(--color-primary-teal)] border-[var(--color-primary-teal)]/20' :
                        p.status === 'Possible' ? 'bg-[var(--color-accent-gold)]/10 text-[var(--color-accent-gold)] border-[var(--color-accent-gold)]/20' :
                        'bg-white/5 text-white/50 border-white/10'
                      }`}>
                        {p.status}
                      </span>
                    </div>
                    
                    <h3 className="font-editorial text-2xl md:text-3xl text-white mb-2">{p.title}</h3>
                    <p className="text-sm font-functional text-white/60 mb-6 max-w-md">{p.desc}</p>
                    
                    <div className="flex flex-wrap gap-8">
                      <div>
                        <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1">
                           Potential Fidelity <span className="text-[7px] bg-white/10 px-1 rounded">PROTOTYPE ESTIMATE</span>
                        </div>
                        <div className="text-xl font-functional text-white">{p.fidelity} <span className="text-xs text-white/40">/ 100</span></div>
                      </div>
                      <div>
                        <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">Evidence</div>
                        <div className="text-sm font-functional text-white mt-1">{p.evidence}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="shrink-0">
                    <button 
                      onClick={() => navigate('/app/knowledge')}
                      className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[var(--color-primary-navy)] transition-all"
                    >
                      <Network size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-lg text-xs font-functional text-white/50 flex items-start gap-3">
            <span className="text-[10px] font-mono tracking-widest text-[var(--color-accent-gold)] uppercase border border-[var(--color-accent-gold)]/30 px-1 rounded shrink-0">NOTICE</span>
            Scores and pathways shown are illustrative estimates generated for this demonstration. Industrial deployment requires expert validation.
          </div>
        </div>
      </div>
    </div>
  );
}
