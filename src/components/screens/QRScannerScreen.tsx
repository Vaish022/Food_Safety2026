import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { QrCode, Camera, CheckCircle2, AlertTriangle, ArrowRight, Search, Sparkles } from 'lucide-react';

export const QRScannerScreen: React.FC = () => {
  const { batches, selectBatchByCode, setCurrentScreen } = useApp();
  const [manualCode, setManualCode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleScanSample = (code: string) => {
    const success = selectBatchByCode(code);
    if (success) {
      setCurrentScreen('verify');
    } else {
      setErrorMsg(`Batch #${code} not found in current ledger.`);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode) return;
    const clean = manualCode.trim().toUpperCase().replace('#', '');
    const success = selectBatchByCode(clean);
    if (success) {
      setCurrentScreen('verify');
    } else {
      setErrorMsg(`Batch #${clean} not found in database.`);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-2xl mx-auto">
      <div className="text-center space-y-1">
        <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">QR Traceability Scanner</h1>
        <p className="text-xs text-[#7A786E]">
          Scan crates, boxes, or retail consumer packaging to verify origin & cold chain integrity
        </p>
      </div>

      {/* Simulated Scanner Viewport */}
      <div className="bg-white rounded-3xl border border-[#E8E6DA] p-6 shadow-xs text-center space-y-4">
        <div className="w-56 h-56 mx-auto bg-[#1E3A1D] rounded-3xl relative flex items-center justify-center overflow-hidden border-2 border-[#2D5A27] shadow-inner">
          <div className="absolute inset-4 border-2 border-dashed border-[#A7F3D0]/60 rounded-2xl animate-pulse"></div>
          <div className="text-center text-white space-y-2 z-10 p-4">
            <Camera className="w-10 h-10 mx-auto text-[#A7F3D0]" />
            <p className="text-xs font-semibold text-white/90">Point camera at QR code</p>
            <span className="text-[10px] text-white/60 block">Auto-detection active</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] rounded-xl text-xs flex items-center justify-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Quick Sample Clickers */}
        <div className="space-y-2 pt-2">
          <span className="text-xs font-bold text-[#7A786E] uppercase tracking-wider block">
            Tap a demo batch to simulate instant scan:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {batches.map((b) => (
              <button
                key={b.id}
                onClick={() => handleScanSample(b.batchCode)}
                className="p-2.5 rounded-xl bg-[#FDFCF8] hover:bg-[#EBF7EE] border border-[#E8E6DA] hover:border-[#2D5A27] text-left transition flex items-center justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#2D5A27] block">#{b.batchCode}</span>
                  <span className="text-xs text-[#2D3129] font-medium truncate block max-w-[120px]">{b.produceName.split(' ')[0]}</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#7A786E]" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Manual Code Entry */}
      <form onSubmit={handleManualSubmit} className="bg-white rounded-3xl border border-[#E8E6DA] p-4 sm:p-5 shadow-xs space-y-3">
        <h3 className="font-bold text-xs text-[#2D3129] uppercase tracking-wider">
          Or Enter Batch Code Manually
        </h3>
        
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. FD1024, FD1025"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            className="flex-1 px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] text-xs font-mono font-bold uppercase focus:border-[#2D5A27]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Verify</span>
          </button>
        </div>
      </form>
    </div>
  );
};
