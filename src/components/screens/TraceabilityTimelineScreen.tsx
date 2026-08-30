import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProduceBatch, JourneyCheckpoint } from '../../types';
import {
  ShieldCheck,
  MapPin,
  Clock,
  Thermometer,
  Droplets,
  Lock,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  Share2,
  Sliders,
  Sparkles
} from 'lucide-react';

export const TraceabilityTimelineScreen: React.FC = () => {
  const { selectedBatch, batches, setSelectedBatch, setCurrentScreen, openHandoverForBatch, openSimulatorForBatch } = useApp();
  const batch = selectedBatch || batches[0];

  if (!batch) {
    return (
      <div className="p-8 text-center space-y-3">
        <p className="text-xs text-[#7A786E]">No batch currently selected.</p>
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="px-4 py-2 bg-[#2D5A27] text-white text-xs font-bold rounded-xl"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-4xl mx-auto">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="p-2 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#2D5A27] bg-[#EBF7EE] px-2 py-0.5 rounded-md border border-[#A7F3D0]">
                #{batch.batchCode}
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">{batch.produceName}</h1>
            </div>
            <p className="text-xs text-[#7A786E]">Farm-to-Consumer End-to-End Cold Chain Ledger</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => openHandoverForBatch(batch)}
            className="px-3.5 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white font-bold text-xs transition shadow-xs flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Transfer Custody</span>
          </button>
        </div>
      </div>

      {/* Batch Overview Banner Card */}
      <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 sm:p-6 shadow-xs grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <span className="text-[10px] text-[#7A786E] uppercase tracking-wider block">Grower / FPO</span>
          <strong className="text-sm font-bold text-[#2D3129] block">{batch.farmerName}</strong>
          <span className="text-xs text-[#7A786E]">{batch.farmerFPO}</span>
        </div>

        <div>
          <span className="text-[10px] text-[#7A786E] uppercase tracking-wider block">Harvest Origin</span>
          <strong className="text-sm font-bold text-[#2D3129] block">{batch.farmerLocation}</strong>
          <span className="text-xs text-[#7A786E]">{batch.harvestDate}</span>
        </div>

        <div>
          <span className="text-[10px] text-[#7A786E] uppercase tracking-wider block">Cold Compliance</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-base font-extrabold text-[#2D5A27]">{batch.safetyScore}/100</span>
            <span className="text-xs text-[#7A786E]">({batch.currentTemp}°C)</span>
          </div>
          <span className="text-[10px] text-[#7A786E]">Target: {batch.targetMinTemp}°–{batch.targetMaxTemp}°C</span>
        </div>

        <div>
          <span className="text-[10px] text-[#7A786E] uppercase tracking-wider block">Current Stage</span>
          <span className="inline-block mt-0.5 font-bold text-xs px-2.5 py-1 rounded-full bg-[#EBF7EE] text-[#2D5A27] border border-[#A7F3D0]">
            📍 {batch.currentStage}
          </span>
        </div>
      </div>

      {/* Timeline Journey Steps */}
      <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 sm:p-7 shadow-xs space-y-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#7A786E]">
          Verified Checkpoint History
        </h2>

        <div className="space-y-6 relative before:absolute before:top-3 before:bottom-3 before:left-[19px] before:w-0.5 before:bg-[#E8E6DA]">
          {batch.journey.map((chk, idx) => (
            <div key={chk.id || idx} className="relative flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#2D5A27] text-white flex items-center justify-center font-bold text-sm shrink-0 z-10 shadow-xs">
                {idx + 1}
              </div>

              <div className="flex-1 bg-[#FDFCF8] rounded-2xl border border-[#E8E6DA] p-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-[#2D3129]">{chk.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-[#EBF7EE] text-[#2D5A27] rounded-md border border-[#A7F3D0]">
                      {chk.stage}
                    </span>
                  </div>
                  <span className="text-xs text-[#7A786E]">{chk.timestamp}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#7A786E]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#4A7C44]" />
                    {chk.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-[#4A7C44]" />
                    {chk.temperatureRecorded}°C ({chk.humidityRecorded}% RH)
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[#2D5A27]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {chk.verifiedHash}
                  </span>
                </div>

                {chk.sealNumber && (
                  <div className="text-[11px] bg-white p-2 rounded-xl border border-[#E8E6DA] flex items-center justify-between">
                    <span className="text-[#7A786E]">Tamper Seal: <strong className="font-mono text-[#2D3129]">{chk.sealNumber}</strong></span>
                    <span className="text-[#2D5A27] font-bold">✅ Verified Intact</span>
                  </div>
                )}

                {chk.notes && (
                  <p className="text-xs text-[#2D3129] italic bg-white/60 p-2 rounded-lg">
                    "{chk.notes}"
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
