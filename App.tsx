
import React, { useState, useRef, useCallback } from 'react';
import CameraViewport, { CameraHandle } from './components/CameraViewport';
import ForensicHUD from './components/ForensicHUD';
import AnalysisDisplay from './components/AnalysisDisplay';
import { AppState, ForensicReport } from './types';
import { analyzeForensics, restoreNeutralizedImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [report, setReport] = useState<ForensicReport | null>(null);
  const [restoredImage, setRestoredImage] = useState<string | undefined>();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const cameraRef = useRef<CameraHandle>(null);

  const startAnalysis = useCallback(async () => {
    if (state !== AppState.IDLE) return;
    
    const image = cameraRef.current?.capture();
    if (!image) return;

    setCapturedImage(image);
    setState(AppState.ANALYZING);

    try {
      // Step 1: Analyze forensics
      const forensicData = await analyzeForensics(image);
      setReport(forensicData);
      setState(AppState.RESTORING);

      // Step 2: Restore neutralized version
      const restored = await restoreNeutralizedImage(image);
      setRestoredImage(restored);
      setState(AppState.RESULT);
    } catch (err) {
      console.error("Forensic analysis failed:", err);
      setState(AppState.IDLE);
      alert("Analysis failed. Please ensure subject is clearly visible.");
    }
  }, [state]);

  const handleReset = () => {
    setState(AppState.IDLE);
    setReport(null);
    setRestoredImage(undefined);
    setCapturedImage(null);
  };

  const getHUDStatus = () => {
    switch (state) {
      case AppState.IDLE: return "READY FOR SCAN";
      case AppState.ANALYZING: return "EXTRACTING METADATA...";
      case AppState.RESTORING: return "NEUTRALIZING FILTERS...";
      case AppState.RESULT: return "ANALYSIS COMPLETE";
      default: return "SYSTEM ACTIVE";
    }
  };

  return (
    <div className="relative h-screen w-screen bg-slate-950 flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-50 h-14 border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-cyan-500 rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-cyan-500" />
          </div>
          <h1 className="text-xl font-black italic tracking-tighter text-white uppercase">
            Core-Sight<span className="text-cyan-400 font-light">Neutralizer</span>
          </h1>
        </div>
        <div className="text-[10px] mono text-cyan-500/60 hidden md:block">
          SECURE_LINE: ACTIVE // AES_256_ENC
        </div>
      </div>

      {/* Main Viewport Container */}
      <div className="flex-1 relative">
        <CameraViewport ref={cameraRef} />
        <ForensicHUD 
          scanning={state === AppState.ANALYZING || state === AppState.RESTORING} 
          status={getHUDStatus()} 
        />
      </div>

      {/* Persistent Call-to-Action */}
      {state === AppState.IDLE && (
        <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center px-6">
          <button
            onClick={startAnalysis}
            className="group relative flex items-center justify-center w-24 h-24"
          >
            {/* Animated Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-cyan-500 animate-[ping_3s_linear_infinite] opacity-20" />
            <div className="absolute inset-2 rounded-full border border-cyan-400 group-hover:scale-110 transition-transform" />
            
            {/* The Button Body */}
            <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.5)] group-active:scale-95 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            
            <div className="absolute -bottom-10 whitespace-nowrap mono text-[10px] tracking-widest text-cyan-400 uppercase opacity-70">
              INITIATE_FORENSIC_SCAN
            </div>
          </button>
        </div>
      )}

      {/* Results Overlay */}
      {state === AppState.RESULT && report && capturedImage && (
        <AnalysisDisplay 
          report={report} 
          restoredImage={restoredImage} 
          originalImage={capturedImage}
          onReset={handleReset}
        />
      )}

      {/* Loading Glass Overlays */}
      {(state === AppState.ANALYZING || state === AppState.RESTORING) && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm">
           <div className="text-center space-y-6 max-w-xs p-8">
              <div className="relative w-20 h-20 mx-auto">
                 <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full" />
                 <div className="absolute inset-0 border-4 border-t-cyan-500 rounded-full animate-spin" />
              </div>
              <div className="mono space-y-2">
                 <h3 className="text-cyan-400 text-sm font-bold tracking-widest uppercase animate-pulse">
                    {state === AppState.ANALYZING ? "DECODING NEURAL PATTERNS" : "RECONSTRUCTING TRUTH LAYER"}
                 </h3>
                 <p className="text-slate-400 text-[10px] uppercase leading-relaxed">
                    Accessing Gemini Vision Engine...<br/>
                    Cross-referencing digital signatures...
                 </p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
