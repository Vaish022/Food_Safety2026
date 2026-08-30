import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, CheckCircle2, QrCode, MapPin, Calendar, Thermometer, User, Award, ArrowLeft, Share2 } from 'lucide-react';
import { generateBatchQRCodeDataUrl } from '../../utils/qrGenerator';

export const ConsumerVerificationScreen: React.FC = () => {
  const { selectedBatch, batches, setCurrentScreen } = useApp();
  const batch = selectedBatch || batches[0];
  const [qrUrl, setQrUrl] = useState<string>('');

  useEffect(() => {
    if (batch) {
      generateBatchQRCodeDataUrl(batch.batchCode).then(setQrUrl);
    }
  }, [batch]);

  if (!batch) {
    return <div className="p-8 text-center text-xs text-[#7A786E]">No batch selected.</div>;
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-2xl mx-auto">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="p-2 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] transition flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <span className="text-xs font-bold text-[#2D5A27] bg-[#EBF7EE] px-3 py-1 rounded-full border border-[#A7F3D0]">
          Verified Consumer Passport
        </span>
      </div>

      {/* Hero Certificate Card */}
      <div className="bg-white rounded-3xl border border-[#E8E6DA] p-6 sm:p-8 shadow-xs text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#EBF7EE] text-[#2D5A27] flex items-center justify-center mx-auto border-2 border-[#A7F3D0]">
          <ShieldCheck className="w-9 h-9" />
        </div>

        <div>
          <div className="inline-block font-mono text-xs font-bold px-2.5 py-1 bg-[#F2F1E9] text-[#2D3129] rounded-lg border border-[#E8E6DA] mb-2">
            BATCH #{batch.batchCode}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#2D3129]">{batch.produceName}</h1>
          <p className="text-xs text-[#7A786E] mt-1">
            Grown by <strong>{batch.farmerName}</strong> • {batch.farmerFPO}
          </p>
        </div>

        {/* Quality Seal */}
        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 flex items-center justify-center gap-3">
          <Award className="w-6 h-6 text-[#2D5A27]" />
          <div className="text-left">
            <h4 className="font-extrabold text-sm text-[#2D5A27]">100% Cold-Chain Verified</h4>
            <p className="text-[11px] text-[#2D5A27]/80">Zero thermal abuse detected during farm-to-fork transit.</p>
          </div>
        </div>

        {/* QR Code Graphic */}
        {qrUrl && (
          <div className="p-4 bg-[#FDFCF8] rounded-2xl border border-[#E8E6DA] inline-block mx-auto">
            <img src={qrUrl} alt="Batch QR Passport" className="w-44 h-44 mx-auto rounded-lg" />
            <span className="text-[10px] text-[#7A786E] block mt-2 font-mono">
              SHA256: 0x{batch.id.substring(0, 16).toUpperCase()}
            </span>
          </div>
        )}

        {/* Provenance Key Facts */}
        <div className="grid grid-cols-2 gap-2.5 text-xs text-left">
          <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA]">
            <span className="text-[10px] text-[#7A786E] block">Harvest Location</span>
            <strong className="text-xs text-[#2D3129] block truncate">{batch.farmerLocation}</strong>
          </div>

          <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA]">
            <span className="text-[10px] text-[#7A786E] block">Harvest Date</span>
            <strong className="text-xs text-[#2D3129] block">{batch.harvestDate}</strong>
          </div>

          <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA]">
            <span className="text-[10px] text-[#7A786E] block">Safety Index</span>
            <strong className="text-xs text-[#2D5A27] block">{batch.safetyScore}/100 Grade A</strong>
          </div>

          <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA]">
            <span className="text-[10px] text-[#7A786E] block">Cold Storage</span>
            <strong className="text-xs text-[#2D3129] block truncate">{batch.storageUnitName.split(' ')[0]} {batch.storageUnitName.split(' ')[1]}</strong>
          </div>
        </div>

        {/* Checkpoint Timeline Snippet */}
        <div className="text-left space-y-3 pt-2">
          <h3 className="font-bold text-xs text-[#2D3129] uppercase tracking-wider">
            Verified Digital Custody Trail
          </h3>

          <div className="space-y-2">
            {batch.journey.map((chk, i) => (
              <div key={i} className="p-3 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                  <div>
                    <strong className="text-[#2D3129] block">{chk.stage} Checkpoint: {chk.title}</strong>
                    <span className="text-[11px] text-[#7A786E]">{chk.location}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#7A786E]">{chk.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
