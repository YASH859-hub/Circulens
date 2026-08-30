import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CirculensInterface() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;

    const checkTime = () => {
      if (video.duration && videoOverlayRef.current) {
        const timeLeft = video.duration - video.currentTime;
        let nextOpacity = 1;
        if (video.currentTime < 0.5) {
          nextOpacity = video.currentTime / 0.5;
        } else if (timeLeft < 0.5) {
          nextOpacity = Math.max(0, timeLeft / 0.5);
        }
        
        videoOverlayRef.current.style.opacity = nextOpacity.toString();
      }
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const handlePlay = () => {
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const handleEnded = () => {
      if (videoOverlayRef.current) {
        videoOverlayRef.current.style.opacity = '0';
      }
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch((error) => {
              // Silently ignore autoplay/power-save interruptions
              if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
                console.warn("Video playback was interrupted:", error);
              }
            });
          }
        }
      }, 100);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);

    if (!video.paused) {
      handlePlay();
    }

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FFFFFF] text-[#000000] font-inter">
      
      {/* Background Video Layer */}
      <div 
        ref={videoOverlayRef}
        className="absolute top-[300px] right-0 bottom-0 left-0 z-0 opacity-0 transition-opacity duration-100 ease-linear"
      >
        <video 
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          className="w-full h-full object-cover"
          autoPlay
          muted
          playsInline
        />
        {/* Gradient Overlay on Video */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-transparent to-[#FFFFFF]" />
      </div>

      {/* Navigation Bar (z-10) */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="text-3xl tracking-tight font-instrument text-[#000000]">
          CIRCULENS
        </div>
        <button 
          onClick={() => navigate('/app')}
          className="rounded-full px-6 py-2.5 text-sm bg-[#000000] text-[#FFFFFF] hover:scale-[1.03] transition-transform duration-300 ease-out"
        >
          New Analysis
        </button>
      </nav>

      {/* Hero Section (z-10) */}
      <main className="relative z-10 pt-[calc(8rem-75px)] pb-40 flex flex-col items-center justify-center text-center px-6">
        
        <div className="text-xs sm:text-sm tracking-[0.2em] font-inter text-[#6F6F6F] uppercase mb-8 animate-fade-rise">
          AAVISHKAR 2026–27 · CIRCULAR CHEM LAB
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-[8rem] max-w-7xl font-normal font-instrument leading-[0.95] tracking-[-2.46px] text-[#000000] animate-fade-rise">
          Understand <span className="italic text-[#6F6F6F]">waste.</span> Discover <span className="italic text-[#6F6F6F]">value.</span>
        </h1>
        
        <div className="animate-fade-rise-delay mt-8 flex flex-col items-center">
          <p className="text-sm sm:text-base max-w-2xl font-semibold tracking-wide text-[#6F6F6F]">
            AI POWERED WASTE VALORIZATION INTELLIGENCE
          </p>
          <p className="text-base sm:text-lg max-w-2xl mt-4 leading-relaxed text-[#6F6F6F]">
            AI-powered intelligence for translating documented circular chemistry into practical pathways that turn real-world waste into valuable resources.
          </p>
        </div>
        
        <button 
          onClick={() => navigate('/app')}
          className="rounded-full px-14 py-5 text-base mt-12 bg-[#000000] text-[#FFFFFF] hover:scale-[1.03] transition-transform duration-300 ease-out animate-fade-rise-delay-2"
        >
          Analyze Waste
        </button>

      </main>

    </div>
  );
}
