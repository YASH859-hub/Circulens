import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, X, ChevronRight, Beaker } from 'lucide-react';

interface AnalysisWorkspaceProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'form' | 'analyzing' | 'results';

export default function AnalysisWorkspace({ isOpen, onClose }: AnalysisWorkspaceProps) {
  const [step, setStep] = useState<Step>('form');
  const [analysisProgress, setAnalysisProgress] = useState(0);

  const analysisStages = [
    "Profiling waste",
    "Interpreting material class",
    "Searching scientific pathways",
    "Evaluating compatibility",
    "Ranking feasibility",
    "Estimating circular impact"
  ];

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setAnalysisProgress(0);
    }
  }, [isOpen]);

  // Handle analysis progression
  useEffect(() => {
    if (step === 'analyzing') {
      let currentStage = 0;
      const interval = setInterval(() => {
        currentStage++;
        setAnalysisProgress(currentStage);
        if (currentStage >= analysisStages.length) {
          clearInterval(interval);
          setTimeout(() => {
            setStep('results');
          }, 800);
        }
      }, 1000); // 1 sec per stage
      return () => clearInterval(interval);
    }
  }, [step]);

  const startAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('analyzing');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-[var(--color-primary-charcoal)] border border-white/10 shadow-2xl overflow-hidden glass-panel"
            style={{ borderRadius: '24px' }} // Explicit inline for clarity
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[var(--color-text-muted)] uppercase">
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary-teal)] animate-pulse" />
                NEW WASTE ANALYSIS
              </div>
              <button onClick={onClose} className="p-2 text-white/50 hover:text-white transition-colors rounded-full hover:bg-white/5">
                <X size={20} />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-8 sm:p-10 min-h-[400px] flex flex-col justify-center">
              
              {/* Form Step */}
              {step === 'form' && (
                <motion.form 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  onSubmit={startAnalysis}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-white/50 uppercase tracking-widest mb-2">What waste stream are you analyzing?</label>
                      <select required className="w-full bg-white/5 border border-white/10 text-white rounded-none p-4 outline-none focus:border-[var(--color-primary-teal)] font-functional appearance-none">
                        <option value="rice_husk" className="bg-gray-900">Rice Husk</option>
                        <option value="sawdust" className="bg-gray-900">Sawdust</option>
                        <option value="dye_sludge" className="bg-gray-900">Textile Dye Sludge</option>
                        <option value="whey" className="bg-gray-900">Whey</option>
                      </select>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-xs font-mono text-white/50 uppercase tracking-widest mb-2">Approximate quantity</label>
                        <input type="number" required defaultValue="500" className="w-full bg-white/5 border border-white/10 text-white rounded-none p-4 outline-none focus:border-[var(--color-primary-teal)] font-functional" />
                      </div>
                      <div className="w-32 flex items-end">
                        <div className="w-full bg-white/5 border border-white/10 text-white/50 rounded-none p-4 font-functional text-center pointer-events-none">
                          kg / week
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/50 uppercase tracking-widest mb-2">Location / Cluster</label>
                      <input type="text" required defaultValue="Nashik" className="w-full bg-white/5 border border-white/10 text-white rounded-none p-4 outline-none focus:border-[var(--color-primary-teal)] font-functional" />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-mono text-white/50 uppercase tracking-widest mb-2">Available processing capability</label>
                      <select required className="w-full bg-white/5 border border-white/10 text-white rounded-none p-4 outline-none focus:border-[var(--color-primary-teal)] font-functional appearance-none">
                        <option value="basic" className="bg-gray-900">Basic processing</option>
                        <option value="thermal" className="bg-gray-900">Thermal treatment</option>
                        <option value="chemical" className="bg-gray-900">Chemical reactors</option>
                        <option value="none" className="bg-gray-900">None</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <button type="button" className="flex items-center gap-2 text-xs font-mono text-[var(--color-primary-teal)] hover:text-white transition-colors">
                      <Mic size={16} />
                      Describe by Voice
                      <span className="text-white/30 ml-2">English | हिन्दी | मराठी</span>
                    </button>

                    <button type="submit" className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-[var(--color-primary-teal)] hover:text-white transition-all flex items-center gap-2">
                      START ANALYSIS <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.form>
              )}

              {/* Analyzing Step */}
              {step === 'analyzing' && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <h3 className="text-xl font-editorial text-white mb-12 tracking-wide">ANALYSIS IN PROGRESS</h3>
                  
                  <div className="w-full max-w-md space-y-4 text-left">
                    {analysisStages.map((stage, idx) => {
                      const isActive = idx === analysisProgress;
                      const isPast = idx < analysisProgress;
                      
                      return (
                        <div key={idx} className={`flex items-center gap-4 transition-all duration-500 ${isPast || isActive ? 'opacity-100' : 'opacity-20'}`}>
                          <div className={`text-xs font-mono w-6 ${isActive ? 'text-[var(--color-primary-teal)]' : 'text-white/50'}`}>
                            0{idx + 1}
                          </div>
                          <div className={`text-sm font-functional uppercase tracking-wider ${isActive ? 'text-white' : 'text-white/50'}`}>
                            / {stage}
                          </div>
                          {isActive && (
                            <motion.div 
                              layoutId="activeIndicator"
                              className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-teal)] ml-auto"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Results Step */}
              {step === 'results' && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="py-4"
                >
                  <h3 className="text-3xl font-editorial text-white mb-8 border-b border-white/10 pb-6">ANALYSIS COMPLETE</h3>
                  
                  <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-10">
                    <div>
                      <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2">WASTE STREAM</div>
                      <div className="text-xl font-functional text-white flex items-center gap-2">
                        RICE HUSK <span className="px-2 py-0.5 rounded text-[9px] bg-white/10 text-white/70 border border-white/10 font-mono">USER INPUT</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2">MATERIAL CLASS</div>
                      <div className="text-xl font-functional text-[var(--color-accent-gold)] flex items-center gap-2">
                        Agricultural Biomass <span className="px-2 py-0.5 rounded text-[9px] bg-[var(--color-accent-gold)]/10 text-[var(--color-accent-gold)] border border-[var(--color-accent-gold)]/20 font-mono">AI ESTIMATE</span>
                      </div>
                    </div>

                    <div className="col-span-2 bg-white/5 border border-white/10 p-6 rounded-lg relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-20"><Beaker size={48} /></div>
                      <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">TOP PATHWAY IDENTIFIED</div>
                      <div className="text-2xl font-editorial text-white mb-4">Silica-Rich Material Recovery</div>
                      
                      <div className="flex flex-wrap gap-6">
                        <div>
                          <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">FEASIBILITY</div>
                          <div className="text-lg text-white font-functional">86 <span className="text-white/40 text-sm">/ 100</span></div>
                        </div>
                        <div>
                          <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">DATA CONFIDENCE</div>
                          <div className="text-lg text-[var(--color-primary-teal)] font-functional">78%</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">VALIDATION</div>
                          <div className="text-sm text-white font-functional mt-1 px-2 py-1 bg-white/10 rounded inline-block">Research-informed</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                     <button onClick={onClose} className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-[var(--color-primary-teal)] hover:text-white transition-all flex items-center gap-2">
                      VIEW FULL ANALYSIS <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
