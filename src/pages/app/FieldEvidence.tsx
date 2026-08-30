import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowUpRight, ShieldCheck, ArrowRight } from 'lucide-react';

export default function FieldEvidence() {
  const navigate = useNavigate();
  
  // Demo data for Bayesian update simulation
  const chartData = [
    { name: 'Prior', fidelity: 72 },
    { name: 'Attempt 01', fidelity: 74 },
    { name: 'Attempt 02', fidelity: 73 },
    { name: 'Attempt 03', fidelity: 76 },
    { name: 'Attempt 04', fidelity: 81 },
    { name: 'Current', fidelity: 86 },
  ];

  return (
    <div className="max-w-6xl">
      <header className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <h1 className="font-editorial text-4xl md:text-5xl text-white mb-2 uppercase tracking-wide">Field Evidence</h1>
          <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
            Continuous validation loop via real-world reports.
          </p>
        </div>
        <div className="text-[10px] font-mono text-[var(--color-primary-teal)] uppercase tracking-widest font-bold">
          BAYESIAN UPDATE ACTIVE
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
        
        {/* Real-world reports */}
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-sm font-mono text-white tracking-widest uppercase border-l-2 border-white pl-3 mb-6">Real-world Reports</h2>
          
          <div className="space-y-4">
            {[
              { id: '01', outcome: 'Successful', update: '+2', color: 'text-[var(--color-primary-teal)]' },
              { id: '02', outcome: 'Partial', update: '-1', color: 'text-orange-400' },
              { id: '03', outcome: 'Successful', update: '+3', color: 'text-[var(--color-primary-teal)]' },
              { id: '04', outcome: 'Optimized', update: '+5', color: 'text-[var(--color-primary-teal)]' },
            ].map((report, i) => (
              <div key={i} className="p-4 bg-[var(--color-primary-charcoal)] border border-white/10 rounded-xl relative overflow-hidden">
                <div className="absolute left-0 top-0 w-1 h-full bg-white/20" />
                <div className="flex justify-between items-center mb-2 pl-2">
                  <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Attempt {report.id}</div>
                  <div className={`text-xs font-mono font-bold ${report.color}`}>{report.update}</div>
                </div>
                <div className="pl-2">
                  <span className="text-xs font-functional text-white/70">Outcome: </span>
                  <span className="text-sm font-functional text-white font-medium">{report.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-mono text-white tracking-widest uppercase border-l-2 border-[var(--color-primary-teal)] pl-3 mb-6">Fidelity Over Time</h2>
          
          <div className="bg-[var(--color-primary-charcoal)] border border-white/10 rounded-2xl p-6 h-[300px] mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 100]} stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-primary-charcoal)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--color-primary-teal)', fontFamily: 'monospace', fontSize: '12px' }}
                  labelStyle={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace', fontSize: '10px', marginBottom: '4px' }}
                />
                <Line type="monotone" dataKey="fidelity" stroke="var(--color-primary-teal)" strokeWidth={2} dot={{ fill: 'var(--color-primary-teal)', r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-4">
             <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-center">
               <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">Prior</div>
               <div className="text-2xl font-mono text-white">72</div>
             </div>
             <div className="p-4 bg-[var(--color-primary-teal)]/10 border border-[var(--color-primary-teal)]/20 rounded-xl text-center flex flex-col items-center justify-center">
               <div className="text-[10px] font-mono text-[var(--color-primary-teal)] uppercase tracking-widest mb-1 flex items-center gap-1"><ArrowUpRight size={12}/> Field Evidence</div>
               <div className="text-lg font-mono text-[var(--color-primary-teal)] font-bold">+14</div>
             </div>
             <div className="p-4 bg-white/10 border border-white/20 rounded-xl text-center">
               <div className="text-[10px] font-mono text-white/60 uppercase tracking-widest mb-1">Current</div>
               <div className="text-2xl font-mono text-white font-bold">86</div>
             </div>
          </div>
        </div>

      </div>

      <div className="p-4 border border-[var(--color-accent-gold)]/30 bg-[var(--color-accent-gold)]/5 rounded-lg flex items-start gap-4">
        <ShieldCheck size={20} className="text-[var(--color-accent-gold)] shrink-0 mt-0.5" />
        <div className="text-xs font-functional text-white/80 leading-relaxed">
          <strong className="text-[var(--color-accent-gold)] font-mono tracking-widest uppercase">Scalability Mechanism: </strong> 
          Every validated field outcome improves the fidelity score for future recommendations. 
          The interface visualizes this planned prototype mechanism, utilizing Bayesian updates to bridge laboratory science with industrial reality.
        </div>
      </div>

      <div className="flex justify-end pt-8 mt-8 border-t border-white/10">
         <button 
           onClick={() => navigate('/app/matches')}
           className="px-6 py-3 bg-white text-[var(--color-primary-navy)] font-mono text-xs font-bold tracking-widest uppercase hover:bg-white/90 transition-colors flex items-center gap-3"
         >
           OPTIONAL: FIND MATCHES <ArrowRight size={16} />
         </button>
      </div>
    </div>
  );
}
