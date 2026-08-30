import { Activity, Beaker, CheckCircle2, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Overview() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl">
      <header className="mb-12">
        <h1 className="font-editorial text-5xl md:text-6xl text-white mb-4">MATERIAL INTELLIGENCE</h1>
        <p className="text-sm font-mono text-white/60 tracking-widest uppercase">
          Translate documented chemistry into practical circular pathways.
        </p>
      </header>

      {/* Live System Status */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
        {[
          { label: 'PROCESS KNOWLEDGE GRAPH', status: 'ONLINE', active: true },
          { label: 'AI REASONING ENGINE', status: 'ONLINE', active: true },
          { label: 'FIDELITY ENGINE', status: 'ONLINE', active: true },
          { label: 'SAFETY CHECK', status: 'ONLINE', active: true },
          { label: 'FIELD VALIDATION', status: 'ACTIVE', active: true, highlight: true },
        ].map((sys, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={sys.label} 
            className={`p-4 border ${sys.highlight ? 'border-[var(--color-accent-gold)]/50 bg-[var(--color-accent-gold)]/5' : 'border-white/10 bg-white/5'} rounded-lg backdrop-blur-sm flex flex-col justify-between h-24`}
          >
            <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest leading-tight">{sys.label}</div>
            <div className={`text-xs font-mono font-bold tracking-widest ${sys.highlight ? 'text-[var(--color-accent-gold)]' : 'text-[var(--color-primary-teal)]'} flex items-center gap-2`}>
              <span className={`w-1.5 h-1.5 rounded-full ${sys.highlight ? 'bg-[var(--color-accent-gold)]' : 'bg-[var(--color-primary-teal)]'} animate-pulse`} />
              {sys.status}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-sm font-mono text-white/50 tracking-widest uppercase">Recent Analyses</h2>
        <button 
          onClick={() => navigate('/app/analysis')}
          className="text-xs font-mono text-[var(--color-primary-teal)] hover:text-white transition-colors tracking-widest uppercase flex items-center gap-2"
        >
          + NEW WASTE ANALYSIS
        </button>
      </div>

      {/* Recent Analyses List */}
      <div className="space-y-4">
        {[
          { 
            waste: 'Rice Husk', 
            qty: '500 kg / week', 
            status: 'Pathway Identified', 
            fidelity: 86, 
            evidence: 'Research-backed',
            icon: CheckCircle2,
            color: 'text-[var(--color-primary-teal)]'
          },
          { 
            waste: 'Dairy Whey', 
            qty: '800 kg / week', 
            status: 'Awaiting pathway verification', 
            fidelity: '--', 
            evidence: 'Pending',
            icon: Activity,
            color: 'text-white/50'
          },
          { 
            waste: 'Textile Residue', 
            qty: '300 kg / week', 
            status: 'Validation Required', 
            fidelity: 42, 
            evidence: 'Requires Field Check',
            icon: ShieldAlert,
            color: 'text-orange-400'
          },
        ].map((item, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + (idx * 0.1) }}
            key={idx}
            className="group grid grid-cols-1 md:grid-cols-12 gap-4 p-6 border border-white/10 bg-white/5 rounded-xl hover:bg-white/10 transition-colors items-center cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 px-2 py-1 bg-white/10 rounded-bl-lg text-[8px] font-mono text-white/40 uppercase tracking-widest">
              Demo Analysis
            </div>
            
            <div className="md:col-span-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Beaker size={18} className="text-white/70" />
              </div>
              <div>
                <div className="text-sm font-functional font-medium text-white mb-1">{item.waste}</div>
                <div className="text-[10px] font-mono text-white/50 tracking-widest uppercase">{item.qty}</div>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="text-[10px] font-mono text-white/40 tracking-widest uppercase mb-1">Status</div>
              <div className={`text-xs font-mono tracking-wider ${item.color} flex items-center gap-1.5`}>
                <item.icon size={12} /> {item.status}
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-[10px] font-mono text-white/40 tracking-widest uppercase mb-1">Fidelity</div>
              <div className="text-lg font-functional text-white">{item.fidelity}</div>
            </div>

            <div className="md:col-span-3">
              <div className="text-[10px] font-mono text-white/40 tracking-widest uppercase mb-1">Evidence</div>
              <div className="text-xs font-functional text-white/70">{item.evidence}</div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 p-6 border border-white/10 bg-white/5 rounded-xl max-w-2xl">
        <h3 className="text-sm font-mono text-[var(--color-accent-gold)] tracking-widest uppercase mb-4">System Identity</h3>
        <p className="text-sm font-functional text-white/70 leading-relaxed">
          We don't just find a destination for waste. We translate science into a verified circular pathway.
          From documented chemistry to practical resource recovery.
        </p>
      </div>
    </div>
  );
}
