import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProduceBatch, SealStatus, JourneyCheckpoint, UserRole } from '../../types';
import { X, ShieldCheck, CheckCircle2, AlertTriangle, QrCode, Camera, MapPin, Thermometer, Droplets, Lock } from 'lucide-react';

interface HandoverWorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
  batch?: ProduceBatch | null;
}

export const HandoverWorkflowModal: React.FC<HandoverWorkflowModalProps> = ({
  isOpen,
  onClose,
  batch
}) => {
  const { batches, recordHandoverCheckpoint, role } = useApp();
  const targetBatch = batch || batches[0];

  const [toStage, setToStage] = useState<JourneyCheckpoint['stage']>('Transport');
  const [handlerName, setHandlerName] = useState<string>('Vikram Singh (Reefer Driver)');
  const [organization, setOrganization] = useState<string>('ThermalGuard Logistics');
  const [locationName, setLocationName] = useState<string>('Nashik Expressway Depot');
  const [sealNumber, setSealNumber] = useState<string>(`SLR-NSK-${Math.floor(1000 + Math.random() * 9000)}`);
  const [sealStatus, setSealStatus] = useState<SealStatus>('SEAL_INTACT');
  const [handoverTemp, setHandoverTemp] = useState<number>(targetBatch ? targetBatch.currentTemp : 11.2);
  const [notes, setNotes] = useState<string>('Inspection passed; tamper-evident seal verified intact.');

  if (!isOpen || !targetBatch) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const checkpoint: Partial<JourneyCheckpoint> = {
      stage: toStage,
      title: `Custody Handover to ${toStage}`,
      location: locationName,
      coordinates: { lat: 19.9975, lng: 73.7898 },
      handledBy: handlerName,
      handlerRole: role,
      organization: organization,
      temperatureRecorded: handoverTemp,
      humidityRecorded: targetBatch.currentHumidity,
      status: 'COMPLETED',
      verifiedHash: `0x${Math.random().toString(16).substring(2, 10).toUpperCase()}...${Math.random().toString(16).substring(2, 6).toUpperCase()}`,
      sealStatus: sealStatus,
      sealNumber: sealNumber,
      proofOfLocationVerified: true,
      proofOfConditionVerified: true,
      notes: notes
    };

    recordHandoverCheckpoint(targetBatch.batchCode, checkpoint, true);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E8E6DA] w-full max-w-lg overflow-hidden shadow-2xl my-auto">
        <div className="bg-[#1E3A1D] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5 text-[#A7F3D0]" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">Chain-of-Custody Handover</h3>
              <p className="text-xs text-white/80">Batch #{targetBatch.batchCode} ({targetBatch.produceName})</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 text-xs">
          <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA] flex justify-between items-center">
            <div>
              <span className="text-[10px] text-[#7A786E] block">Current Stage</span>
              <strong className="text-xs text-[#2D3129]">{targetBatch.currentStage}</strong>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#7A786E] block">Handing Over To</span>
              <select
                value={toStage}
                onChange={(e) => setToStage(e.target.value as any)}
                className="bg-white border border-[#E8E6DA] rounded-lg px-2 py-1 font-bold text-xs text-[#2D5A27]"
              >
                <option value="Collection">Collection Center</option>
                <option value="Storage">Solar Cold Storage</option>
                <option value="Transport">Reefer Transport</option>
                <option value="Distributor">Distributor Hub</option>
                <option value="Retailer">Retailer Store</option>
                <option value="Consumer">Consumer Delivery</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#2D3129] block mb-1">Receiver Name</label>
              <input
                type="text"
                value={handlerName}
                onChange={(e) => setHandlerName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
              />
            </div>
            <div>
              <label className="font-bold text-[#2D3129] block mb-1">Organization</label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#2D3129] block mb-1">Handover Location</label>
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
              />
            </div>
            <div>
              <label className="font-bold text-[#2D3129] block mb-1">Handover Temp (°C)</label>
              <input
                type="number"
                step="0.1"
                value={handoverTemp}
                onChange={(e) => setHandoverTemp(parseFloat(e.target.value))}
                required
                className="w-full px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
              />
            </div>
          </div>

          {/* Tamper Seal Status */}
          <div className="p-3 bg-[#F9F8F3] rounded-2xl border border-[#E8E6DA] space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-[#2D3129] flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#2D5A27]" />
                Physical Tamper Seal Status
              </span>
              <span className="font-mono text-[11px] text-[#7A786E]">#{sealNumber}</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(['SEAL_INTACT', 'SUSPICIOUS', 'TAMPER_DETECTED'] as SealStatus[]).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSealStatus(status)}
                  className={`py-1.5 px-2 rounded-xl text-center font-bold text-[11px] border transition ${
                    sealStatus === status
                      ? status === 'SEAL_INTACT'
                        ? 'bg-[#2D5A27] text-white border-[#2D5A27]'
                        : status === 'SUSPICIOUS'
                        ? 'bg-[#D97706] text-white border-[#D97706]'
                        : 'bg-[#DC2626] text-white border-[#DC2626]'
                      : 'bg-white text-[#7A786E] border-[#E8E6DA]'
                  }`}
                >
                  {status === 'SEAL_INTACT' ? '✅ Intact' : status === 'SUSPICIOUS' ? '⚠️ Suspicious' : '❌ Broken'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-bold text-[#2D3129] block mb-1">Handover Notes & Quality Remarks</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] font-bold text-xs transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white font-bold text-xs transition shadow-sm flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Sign Digital Custody</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
