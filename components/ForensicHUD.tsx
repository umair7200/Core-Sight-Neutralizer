
import React from 'react';

interface HUDProps {
  scanning: boolean;
  status: string;
}

const ForensicHUD: React.FC<HUDProps> = ({ scanning, status }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 overflow-hidden">
      {/* Scanning Line */}
      {scanning && <div className="scan-line" />}

      {/* Top HUD Elements */}
      <div className="flex justify-between items-start">
        <div className="border-l-2 border-t-2 border-cyan-500 w-16 h-16 opacity-70" />
        <div className="bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 px-4 py-2 rounded-sm text-[10px] mono text-cyan-400">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span>CORE-SIGHT v2.5.4</span>
          </div>
          <div>COORD: 34.0522° N, 118.2437° W</div>
          <div>SIG_STR: 98.4%</div>
        </div>
        <div className="border-r-2 border-t-2 border-cyan-500 w-16 h-16 opacity-70" />
      </div>

      {/* Central Viewfinder */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="w-64 h-64 border border-cyan-500/50 rounded-full flex items-center justify-center">
          <div className="w-48 h-48 border border-dashed border-cyan-500/30 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-2 h-2 bg-cyan-400 rounded-full" />
        </div>
      </div>

      {/* Bottom HUD Elements */}
      <div className="flex justify-between items-end">
        <div className="border-l-2 border-b-2 border-cyan-500 w-16 h-16 opacity-70" />
        <div className="flex-1 px-8 text-center">
            <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-500/50 p-3 rounded-md mb-4 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                <span className="mono text-cyan-400 text-sm tracking-widest uppercase animate-pulse">
                    {status}
                </span>
            </div>
        </div>
        <div className="border-r-2 border-b-2 border-cyan-500 w-16 h-16 opacity-70" />
      </div>
    </div>
  );
};

export default ForensicHUD;
