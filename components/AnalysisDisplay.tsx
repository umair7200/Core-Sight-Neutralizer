
import React from 'react';
import { ForensicReport } from '../types';

interface Props {
  report: ForensicReport;
  restoredImage?: string;
  originalImage: string;
  onReset: () => void;
}

const AnalysisDisplay: React.FC<Props> = ({ report, restoredImage, originalImage, onReset }) => {
  return (
    <div className="fixed inset-0 z-40 bg-slate-950 overflow-y-auto pt-16 pb-24 px-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black tracking-tighter text-white uppercase italic">Forensic Report</h2>
          <button 
            onClick={onReset}
            className="text-cyan-400 mono text-xs uppercase border border-cyan-500/30 px-3 py-1 hover:bg-cyan-500/10 transition-colors"
          >
            [Close_Session]
          </button>
        </div>

        {/* Verdict Badge */}
        <div className={`mb-8 p-6 border-2 text-center rounded-sm ${
          report.verdict === 'GENUINE' 
            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
            : 'border-rose-600 bg-rose-600/10 text-rose-500'
        }`}>
          <div className="text-[10px] mono uppercase mb-1">Final Forensic Verdict</div>
          <div className="text-3xl font-black italic tracking-widest">{report.verdict}</div>
        </div>

        {/* Comparison Views */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="space-y-2">
            <div className="text-[10px] mono text-slate-500 uppercase">Input Frame</div>
            <div className="aspect-[3/4] rounded-sm overflow-hidden border border-slate-800">
              <img src={originalImage} className="w-full h-full object-cover" alt="Original" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-[10px] mono text-cyan-500 uppercase">Restored Neutral</div>
            <div className="aspect-[3/4] rounded-sm overflow-hidden border border-cyan-500/50 shadow-[0_0_20px_rgba(34,211,238,0.2)] bg-slate-900 flex items-center justify-center">
              {restoredImage ? (
                <img src={restoredImage} className="w-full h-full object-cover" alt="Restored" />
              ) : (
                <div className="text-[10px] mono text-cyan-400 animate-pulse">Restoring...</div>
              )}
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="space-y-4 mb-8">
          <MetricBar label="AI Synthesis Conf." value={report.aiSynthesisConfidence} color="rose" />
          <MetricBar label="Filter Probability" value={report.filterProbability} color="amber" />
          <MetricBar label="Authenticity Index" value={report.authenticityScore} color="emerald" />
        </div>

        {/* Anomalies */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-sm">
          <h3 className="text-xs mono text-slate-400 uppercase mb-3 border-b border-slate-800 pb-2">Detected Anomalies</h3>
          <ul className="space-y-2">
            {report.detectedAnomalies.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="text-rose-500 font-bold tracking-widest flex-shrink-0 mt-0.5">!!</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
        
        {restoredImage && (
          <button 
            onClick={() => {
              const link = document.createElement('a');
              link.href = restoredImage;
              link.download = `restored-evidence-${Date.now()}.png`;
              link.click();
            }}
            className="w-full mt-8 bg-cyan-500 text-slate-950 font-black py-4 uppercase tracking-widest hover:bg-cyan-400 transition-colors rounded-sm"
          >
            Export Forensic Receipt
          </button>
        )}
      </div>
    </div>
  );
};

const MetricBar: React.FC<{ label: string; value: number; color: 'rose' | 'amber' | 'emerald' }> = ({ label, value, color }) => {
  const colors = {
    rose: 'bg-rose-500',
    amber: 'bg-amber-500',
    emerald: 'bg-emerald-500',
  };

  return (
    <div>
      <div className="flex justify-between text-[10px] mono mb-1 uppercase">
        <span className="text-slate-400">{label}</span>
        <span className="text-slate-100">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colors[color]} transition-all duration-1000 ease-out`} 
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

export default AnalysisDisplay;
