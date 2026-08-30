import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, X, Volume2, Globe } from 'lucide-react';

interface VoiceInteractionProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VoiceInteraction({ isOpen, onClose }: VoiceInteractionProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [language, setLanguage] = useState('English');

  // Simulate voice interaction for the demo
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    if (isListening) {
      setTranscript('');
      setResponse('');
      
      // Simulate speaking
      timeoutId = setTimeout(() => {
        setTranscript('I generate around 500 kilograms of rice husk every week.');
        setIsListening(false);
        
        // Simulate processing and response
        setTimeout(() => {
          setResponse('I can analyze this waste stream and identify potential circular pathways based on quantity, location, available processing options and scientific evidence.');
        }, 1500);
        
      }, 3000);
    }
    
    return () => clearTimeout(timeoutId);
  }, [isListening]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-4 right-4 md:bottom-12 md:right-12 w-[calc(100%-2rem)] md:w-[450px] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div className="bg-[var(--color-primary-navy)] p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <Mic size={20} className="text-[var(--color-accent-gold)]" />
                <span className="font-semibold tracking-wide">AI Assistant</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-xs bg-white/10 px-2 py-1 rounded-full cursor-pointer hover:bg-white/20 transition-colors">
                  <Globe size={14} />
                  <span>{language}</span>
                </div>
                <button onClick={onClose} className="hover:text-gray-300 transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 h-[300px] flex flex-col justify-end gap-4 bg-gray-50">
              {transcript && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="self-end max-w-[85%] bg-[var(--color-primary-navy)] text-white p-4 rounded-2xl rounded-tr-sm shadow-sm"
                >
                  <p className="text-sm">{transcript}</p>
                </motion.div>
              )}
              
              {response && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="self-start max-w-[85%] bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-sm shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-primary-teal)] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[10px] font-bold">AI</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-800 leading-relaxed">{response}</p>
                      <button className="mt-2 text-[var(--color-primary-teal)] hover:text-teal-700 flex items-center gap-1 text-xs font-medium">
                        <Volume2 size={14} /> Listen
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
              
              {!transcript && !isListening && !response && (
                <div className="text-center text-gray-400 mb-8">
                  <p className="text-sm">How can I help you profile your waste today?</p>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="p-6 bg-white border-t border-gray-100 flex flex-col items-center">
              <button 
                onClick={() => !isListening && setIsListening(true)}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isListening 
                    ? 'bg-red-50 text-red-500 shadow-inner' 
                    : 'bg-[var(--color-primary-teal)] text-white shadow-lg hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                {isListening ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <div className="w-4 h-4 bg-red-500 rounded-full" />
                  </motion.div>
                ) : (
                  <Mic size={28} />
                )}
              </button>
              
              <div className="mt-4 text-xs font-medium text-gray-500">
                {isListening ? 'Listening...' : 'Tap to speak'}
              </div>
              
              {!isListening && (
                <div className="flex gap-2 mt-4">
                  {['English', 'Hindi', 'Marathi'].map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`text-[10px] px-3 py-1 rounded-full border transition-colors ${
                        language === lang 
                          ? 'bg-[var(--color-primary-navy)] text-white border-[var(--color-primary-navy)]' 
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
