import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlertTriangle, AlertOctagon, Info, CheckCircle2, Bell, ShieldAlert, ArrowRight } from 'lucide-react';

export const AlertsScreen: React.FC = () => {
  const { alerts, acknowledgeAlert, executeActionableAlert, selectBatchByCode, setCurrentScreen } = useApp();

  const handleInspectBatch = (batchCode?: string) => {
    if (batchCode) {
      selectBatchByCode(batchCode);
      setCurrentScreen('timeline');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">Operational Cold-Chain Alerts</h1>
          <p className="text-xs text-[#7A786E]">
            Micro-climate threshold excursions, solar generation warnings, and custody anomalies
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="p-8 bg-white rounded-3xl border border-[#E8E6DA] text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-[#2D5A27] mx-auto" />
            <h3 className="font-bold text-sm text-[#2D3129]">All Systems Normal</h3>
            <p className="text-xs text-[#7A786E]">Zero active cold-chain or power alerts.</p>
          </div>
        ) : (
          alerts.map((alt) => {
            const isCritical = alt.severity === 'CRITICAL';
            const isWarning = alt.severity === 'WARNING';

            return (
              <div
                key={alt.id}
                className={`p-4 sm:p-5 rounded-3xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs ${
                  alt.acknowledged
                    ? 'bg-[#FDFCF8] border-[#E8E6DA] opacity-75'
                    : isCritical
                    ? 'bg-[#FEF2F2] border-[#FECACA]'
                    : isWarning
                    ? 'bg-[#FFFBEB] border-[#FDE68A]'
                    : 'bg-white border-[#E8E6DA]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                    isCritical ? 'bg-[#DC2626] text-white' : isWarning ? 'bg-[#D97706] text-white' : 'bg-[#2D5A27] text-white'
                  }`}>
                    {isCritical ? <AlertOctagon className="w-5 h-5" /> : isWarning ? <AlertTriangle className="w-5 h-5" /> : <Info className="w-5 h-5" />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-sm text-[#2D3129]">{alt.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 border border-current text-xs">
                        {alt.severity}
                      </span>
                    </div>

                    <p className="text-xs text-[#2D3129]/80 leading-relaxed max-w-xl">
                      {alt.message}
                    </p>

                    {alt.actionRequired && (
                      <p className="text-[11px] font-semibold text-[#D97706] bg-white/70 p-2 rounded-xl border border-[#FDE68A]">
                        👉 Action: {alt.actionRequired}
                      </p>
                    )}

                    <span className="text-[10px] text-[#7A786E] block font-mono mt-1">
                      {alt.timestamp} {alt.batchCode ? `• Batch #${alt.batchCode}` : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {alt.batchCode && (
                    <button
                      onClick={() => handleInspectBatch(alt.batchCode)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#E8E6DA] hover:bg-[#F2F1E9] text-xs font-bold text-[#2D3129] transition"
                    >
                      Inspect
                    </button>
                  )}

                  {!alt.acknowledged && (
                    <button
                      onClick={() => acknowledgeAlert(alt.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition shadow-xs"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
