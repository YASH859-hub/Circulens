import { useState, FormEvent, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Mic, ArrowRight, Plus, Terminal } from 'lucide-react';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function NewAnalysis() {
  const navigate = useNavigate();
  const { demoMode } = useOutletContext<{demoMode: boolean}>();
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Voice & Form State
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingLang, setRecordingLang] = useState('hi-IN');
  const [extractedData, setExtractedData] = useState<{waste: string, qty: string, source: string, lang: string} | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  
  const [wasteStream, setWasteStream] = useState('rice');
  const [quantity, setQuantity] = useState('500');
  const [sourceIndustry, setSourceIndustry] = useState('Rice Mill');
  const [disposalMethod, setDisposalMethod] = useState('fuel');

  const handleDemoFill = () => {
    setWasteStream('rice');
    setQuantity('500');
    setSourceIndustry('Rice Mill');
    setTranscript('हमारे rice mill से हर हफ्ते करीब 500 किलो rice husk निकलता है।');
    setExtractedData({
      waste: 'Rice Husk',
      qty: '500 kg/week',
      source: 'Rice Mill',
      lang: 'Hindi'
    });
  };

  const mapTranscriptToFields = (text: string) => {
    const lowerText = text.toLowerCase();
    
    let detectedWaste = wasteStream;
    let detectedSource = sourceIndustry;
    let detectedWasteLabel = '';
    
    if (lowerText.includes('rice') || lowerText.includes('chawal') || lowerText.includes('husk')) {
      detectedWaste = 'rice';
      detectedSource = 'Rice Mill';
      detectedWasteLabel = 'Rice Husk';
    } else if (lowerText.includes('sawdust') || lowerText.includes('wood') || lowerText.includes('lakdi')) {
      detectedWaste = 'sawdust';
      detectedSource = 'Sawmill';
      detectedWasteLabel = 'Sawdust';
    } else if (lowerText.includes('whey') || lowerText.includes('milk') || lowerText.includes('dairy') || lowerText.includes('dudh')) {
      detectedWaste = 'whey';
      detectedSource = 'Dairy Processing';
      detectedWasteLabel = 'Dairy Whey';
    } else if (lowerText.includes('dye') || lowerText.includes('textile') || lowerText.includes('kapda')) {
      detectedWaste = 'dye';
      detectedSource = 'Textile Mill';
      detectedWasteLabel = 'Textile Dye Sludge';
    }

    const numberMatch = text.match(/\d+/);
    const detectedQty = numberMatch ? numberMatch[0] : quantity;

    setWasteStream(detectedWaste);
    setSourceIndustry(detectedSource);
    setQuantity(detectedQty);

    if (detectedWasteLabel) {
      setExtractedData({
        waste: detectedWasteLabel,
        qty: `${detectedQty} kg/week`,
        source: detectedSource,
        lang: recordingLang === 'en-IN' ? 'English' : recordingLang === 'mr-IN' ? 'Marathi' : 'Hindi'
      });
    }
  };

  const startRecording = () => {
    setMicError(null);
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setMicError('Speech Recognition API is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    const recognition = new SpeechRecognitionAPI();
    recognition.lang = recordingLang;
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsRecording(true);
      setTranscript('');
      setExtractedData(null);
    };

    recognition.onresult = (event: any) => {
      const current = event.resultIndex;
      const transcriptText = event.results[current][0].transcript;
      setTranscript(transcriptText);
      if (event.results[current].isFinal) {
        mapTranscriptToFields(transcriptText);
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsRecording(false);
      if (event.error === 'not-allowed') {
        setMicError('Microphone access was denied. Please allow microphone permissions in your browser or open the app in a new tab.');
      } else {
        setMicError(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.start();
  };

  const runAnalysis = (e: FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProgress(step);
      if (step >= 8) {
        clearInterval(interval);
        setTimeout(() => navigate('/app/pathways'), 1000);
      }
    }, 800);
  };

  const pipelineSteps = [
    { id: 1, label: 'PROFILE MATERIAL', sub: 'Identify waste characteristics' },
    { id: 2, label: 'RETRIEVE PATHWAYS', sub: 'Search verified knowledge base' },
    { id: 3, label: 'MAP CONSTRAINTS', sub: 'Identify load-bearing parameters' },
    { id: 4, label: 'TEST SUBSTITUTIONS', sub: 'Compare available equipment' },
    { id: 5, label: 'CALCULATE FIDELITY', sub: 'Measure deviation from source method' },
    { id: 6, label: 'RUN SAFETY CHECK', sub: 'Evaluate hazard constraints' },
    { id: 7, label: 'GENERATE SOP', sub: 'Translate verified process into plain language' },
    { id: 8, label: 'CALCULATE ECONOMICS', sub: 'Compare against disposal baseline' },
  ];

  if (isAnalyzing) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center max-w-2xl mx-auto">
        <div className="w-full">
          <div className="text-[10px] font-mono text-[var(--color-primary-teal)] tracking-widest uppercase mb-8 flex items-center gap-3">
             <Terminal size={14} /> AI REASONING PIPELINE ACTIVE
          </div>
          
          <div className="space-y-6">
            {pipelineSteps.map((step, idx) => {
              const isActive = progress === step.id;
              const isPast = progress > step.id;
              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isPast || isActive ? 1 : 0.2, x: 0 }}
                  className={`flex gap-6 ${isActive ? 'scale-105 origin-left' : ''} transition-all duration-300`}
                >
                  <div className={`font-mono text-sm ${isActive ? 'text-[var(--color-primary-teal)]' : 'text-white/40'}`}>
                    0{step.id}
                  </div>
                  <div>
                    <div className={`font-mono tracking-widest uppercase text-sm mb-1 ${isActive ? 'text-white font-bold' : 'text-white/60'}`}>
                      {step.label}
                    </div>
                    <div className="font-functional text-xs text-white/40">
                      {step.sub}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <header className="mb-12 flex justify-between items-end border-b border-white/10 pb-6">
        <div>
          <h1 className="font-editorial text-4xl text-white mb-2 uppercase tracking-wide">New Material Analysis</h1>
          <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
            Describe what you have, what you generate, and what equipment you already possess.
          </p>
        </div>
        {demoMode && (
           <button onClick={handleDemoFill} className="text-[10px] font-mono bg-white/10 px-3 py-1 rounded text-[var(--color-accent-gold)] hover:bg-white/20 transition-colors uppercase tracking-widest">
             Load Demo: Rice Husk
           </button>
        )}
      </header>

      <form onSubmit={runAnalysis} className="space-y-12">
        
        {/* Voice Input */}
        <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
          <div className="flex items-center justify-between mb-4">
             <h2 className="text-xs font-mono text-white/70 tracking-widest uppercase flex items-center gap-2">
               <Mic size={14} className="text-[var(--color-primary-teal)]" />
               Describe by Voice
             </h2>
             <select 
               value={recordingLang}
               onChange={(e) => setRecordingLang(e.target.value)}
               className="bg-white/5 border border-white/10 text-white/70 text-[10px] font-mono tracking-widest outline-none rounded px-2 py-1"
             >
               <option value="en-IN" className="bg-[#0a0a0a]">English</option>
               <option value="hi-IN" className="bg-[#0a0a0a]">हिन्दी</option>
               <option value="mr-IN" className="bg-[#0a0a0a]">मराठी</option>
             </select>
          </div>
          
          <button 
            type="button" 
            onClick={startRecording}
            disabled={isRecording}
            className={`relative flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-xs font-mono uppercase tracking-widest border overflow-hidden ${
              isRecording 
                ? 'bg-red-500/10 border-red-500/50 text-red-400' 
                : 'bg-[var(--color-primary-charcoal)] border-white/20 hover:bg-white/10 text-white/80'
            }`}
          >
            {isRecording && <span className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none" />}
            
            {isRecording ? (
              <div className="flex items-center gap-[3px] h-3 z-10">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-red-500 rounded-full"
                    initial={{ height: '30%' }}
                    animate={{ height: ['30%', '100%', '30%'] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            ) : (
              <span className="w-2 h-2 rounded-full bg-white/40 z-10" />
            )}
            
            <span className="relative z-10">{isRecording ? 'LISTENING...' : 'RECORD VOICE NOTE'}</span>
          </button>

          {micError && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-xs font-mono">
              {micError}
            </motion.div>
          )}

          {transcript && (
            <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="mt-6">
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg text-sm font-functional text-white/80 mb-4">
                "{transcript}"
              </div>
              {extractedData && (
                <>
                  <div className="text-[10px] font-mono text-[var(--color-primary-teal)] tracking-widest uppercase mb-2">AI Extracted</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-[var(--color-primary-charcoal)] p-3 rounded border border-white/10">
                      <div className="text-[9px] font-mono text-white/40 mb-1">WASTE</div>
                      <div className="text-xs font-functional text-white">{extractedData.waste}</div>
                    </div>
                    <div className="bg-[var(--color-primary-charcoal)] p-3 rounded border border-white/10">
                      <div className="text-[9px] font-mono text-white/40 mb-1">QUANTITY</div>
                      <div className="text-xs font-functional text-white">{extractedData.qty}</div>
                    </div>
                    <div className="bg-[var(--color-primary-charcoal)] p-3 rounded border border-white/10">
                      <div className="text-[9px] font-mono text-white/40 mb-1">SOURCE</div>
                      <div className="text-xs font-functional text-white">{extractedData.source}</div>
                    </div>
                    <div className="bg-[var(--color-primary-charcoal)] p-3 rounded border border-white/10">
                      <div className="text-[9px] font-mono text-white/40 mb-1">LANGUAGE</div>
                      <div className="text-xs font-functional text-white">{extractedData.lang}</div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </div>

        {/* Waste Profile */}
        <div>
          <h2 className="text-sm font-mono text-white tracking-widest uppercase mb-6 border-l-2 border-[var(--color-primary-teal)] pl-3">Waste Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Waste Stream</label>
              <select 
                value={wasteStream}
                onChange={e => setWasteStream(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 outline-none focus:border-[var(--color-primary-teal)] font-functional text-sm appearance-none"
              >
                <option value="rice" className="bg-[#0a0a0a]">Rice Husk</option>
                <option value="sawdust" className="bg-[#0a0a0a]">Sawdust</option>
                <option value="whey" className="bg-[#0a0a0a]">Dairy Whey</option>
                <option value="dye" className="bg-[#0a0a0a]">Textile Dye Sludge</option>
              </select>
            </div>
            
            <div className="flex gap-4">
              <div className="space-y-2 flex-1">
                <label className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Quantity</label>
                <input 
                  type="number" 
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 outline-none focus:border-[var(--color-primary-teal)] font-functional text-sm" 
                />
              </div>
              <div className="space-y-2 w-24">
                <label className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Unit</label>
                <div className="w-full bg-white/5 border border-white/10 text-white/50 rounded-lg p-3 font-functional text-sm text-center">kg/wk</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Source Industry</label>
              <input 
                type="text" 
                value={sourceIndustry}
                onChange={e => setSourceIndustry(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 outline-none focus:border-[var(--color-primary-teal)] font-functional text-sm" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Current Disposal Method</label>
              <select 
                value={disposalMethod}
                onChange={e => setDisposalMethod(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-3 outline-none focus:border-[var(--color-primary-teal)] font-functional text-sm appearance-none"
              >
                <option value="fuel" className="bg-[#0a0a0a]">Low-value Fuel / Burning</option>
                <option value="dump" className="bg-[#0a0a0a]">Dumping</option>
                <option value="third" className="bg-[#0a0a0a]">Third-party disposal</option>
              </select>
            </div>
          </div>
        </div>

        {/* Equipment Profile */}
        <div>
          <header className="mb-6">
            <h2 className="text-sm font-mono text-white tracking-widest uppercase border-l-2 border-[var(--color-accent-gold)] pl-3 mb-2">Available Equipment</h2>
            <p className="text-xs font-functional text-white/50 pl-4">What can the business actually use today? (Represented by function)</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {[
              { func: 'HEATING', desc: 'Sustained 150–200°C', active: true },
              { func: 'DRYING', desc: 'Moisture removal', active: false },
              { func: 'GRINDING', desc: 'Particle size reduction', active: true },
              { func: 'MIXING', desc: 'Agitation / Blending', active: false },
              { func: 'FILTRATION', desc: 'Solid/liquid separation', active: false },
              { func: 'STORAGE', desc: 'Sealed vessel', active: true },
            ].map((eq, i) => (
              <div key={i} className={`p-4 border rounded-xl cursor-pointer transition-colors ${eq.active ? 'bg-[var(--color-primary-teal)]/10 border-[var(--color-primary-teal)]/30' : 'bg-white/5 border-white/10 hover:border-white/30'}`}>
                 <div className="flex justify-between items-start mb-2">
                   <div className="text-xs font-mono font-bold tracking-widest text-white">{eq.func}</div>
                   <div className={`w-3 h-3 rounded-sm border ${eq.active ? 'bg-[var(--color-primary-teal)] border-[var(--color-primary-teal)]' : 'border-white/30'}`} />
                 </div>
                 <div className="text-[10px] font-mono text-white/60 tracking-wider uppercase">Function:</div>
                 <div className="text-xs font-functional text-white/80">{eq.desc}</div>
              </div>
            ))}
          </div>
          
          <button type="button" className="text-xs font-mono text-white/60 hover:text-white transition-colors tracking-widest uppercase flex items-center gap-2">
            <Plus size={14} /> Add equipment manually
          </button>
        </div>

        <div className="pt-8 border-t border-white/10 flex justify-end">
          <button type="submit" className="px-8 py-4 bg-white text-[var(--color-primary-navy)] font-mono text-xs font-bold tracking-widest uppercase hover:bg-[var(--color-primary-teal)] hover:text-white transition-colors flex items-center gap-3">
             RUN ANALYSIS <ArrowRight size={16} />
          </button>
        </div>

      </form>
    </div>
  );
}
