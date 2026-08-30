import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ProduceBatch } from '../../types';
import { calculateSmartShelfLifeAndRisk, getProductConfigForBatch } from '../../utils/shelfLifeRiskEngine';
import { X, Sliders, Thermometer, Clock, ShieldAlert, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';

interface ShelfLifeSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  batch?: ProduceBatch | null;
}

export const ShelfLifeSimulatorModal: React.FC<ShelfLifeSimulatorModalProps> = ({
  isOpen,
  onClose,
  batch
}) => {
  const { batches, productConfigs, updateBatch } = useApp();
  const targetBatch = batch || batches[0];

  const [simTemp, setSimTemp] = useState<number>(targetBatch ? targetBatch.currentTemp : 12);
  const [simDoorIncidents, setSimDoorIncidents] = useState<number>(targetBatch ? targetBatch.doorOpenIncidents : 1);
  const [simTransitHours, setSimTransitHours] = useState<number>(targetBatch ? targetBatch.transitDurationHours : 2);
  const [simPowerStatus, setSimPowerStatus] = useState<ProduceBatch['powerStatus']>(targetBatch ? targetBatch.powerStatus : 'SOLAR_RUNNING');

  useEffect(() => {
    if (targetBatch) {
      setSimTemp(targetBatch.currentTemp);
      setSimDoorIncidents(targetBatch.doorOpenIncidents);
      setSimTransitHours(targetBatch.transitDurationHours);
      setSimPowerStatus(targetBatch.powerStatus);
    }
  }, [targetBatch]);

  if (!isOpen || !targetBatch) return null;

  const simResult = calculateSmartShelfLifeAndRisk({
    ...targetBatch,
    currentTemp: simTemp,
    doorOpenIncidents: simDoorIncidents,
    transitDurationHours: simTransitHours,
    powerStatus: simPowerStatus
  });

  const handleApplyToBatch = () => {
    const updated: ProduceBatch = {
      ...targetBatch,
      currentTemp: simTemp,
      doorOpenIncidents: simDoorIncidents,
      transitDurationHours: simTransitHours,
      powerStatus: simPowerStatus,
      smartRiskAnalysis: simResult,
      safetyScore: simResult.safetyScore,
      spoilageRiskScore: simResult.spoilageRiskScore,
      status: simResult.safetyScore >= 80 ? 'SAFE' : simResult.safetyScore >= 50 ? 'WARNING' : 'CRITICAL',
      estimatedRemainingShelfLifeDays: simResult.estimatedRemainingShelfLifeDays,
      primaryRiskFactor: simResult.riskReasons[0],
      aiRecommendations: [simResult.recommendedAction, simResult.farmerRecommendation]
    };

    updateBatch(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E8E6DA] w-full max-w-xl overflow-hidden shadow-2xl my-auto">
        <div className="bg-[#1E3A1D] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
              <Sliders className="w-5 h-5 text-[#A7F3D0]" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                Interactive Shelf-Life Simulator
              </h3>
              <p className="text-xs text-white/80">
                Batch #{targetBatch.batchCode} ({targetBatch.produceName})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Sliders Area */}
          <div className="space-y-4 bg-[#FDFCF8] p-4 rounded-2xl border border-[#E8E6DA]">
            <div>
              <div className="flex justify-between text-xs font-bold text-[#2D3129] mb-1">
                <span className="flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-[#4A7C44]" />
                  Storage Temperature
                </span>
                <span className="text-[#2D5A27]">{simTemp.toFixed(1)}°C</span>
              </div>
              <input
                type="range"
                min="-2"
                max="35"
                step="0.5"
                value={simTemp}
                onChange={(e) => setSimTemp(parseFloat(e.target.value))}
                className="w-full accent-[#2D5A27]"
              />
              <div className="flex justify-between text-[10px] text-[#7A786E] mt-0.5">
                <span>Freezing (-2°C)</span>
                <span>Target: {targetBatch.targetMinTemp}°–{targetBatch.targetMaxTemp}°C</span>
                <span>Ambient (35°C)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-[#2D3129] mb-1">
                <span>Door Open Disruption Incidents</span>
                <span className="text-[#2D5A27]">{simDoorIncidents} times</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="1"
                value={simDoorIncidents}
                onChange={(e) => setSimDoorIncidents(parseInt(e.target.value))}
                className="w-full accent-[#2D5A27]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-[#2D3129] mb-1">
                <span>Transit Exposure Duration</span>
                <span className="text-[#2D5A27]">{simTransitHours} hours</span>
              </div>
              <input
                type="range"
                min="0"
                max="24"
                step="1"
                value={simTransitHours}
                onChange={(e) => setSimTransitHours(parseInt(e.target.value))}
                className="w-full accent-[#2D5A27]"
              />
            </div>
          </div>

          {/* Real-time Dynamic Result */}
          <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#A7F3D0]/60 pb-2">
              <span className="font-bold text-xs text-[#2D5A27] uppercase tracking-wider">
                Simulated Outcome Prediction
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                simResult.riskLevel === 'GREEN' ? 'bg-[#2D5A27] text-white' : simResult.riskLevel === 'YELLOW' ? 'bg-[#D97706] text-white' : 'bg-[#DC2626] text-white'
              }`}>
                {simResult.riskTitle}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/80 p-2.5 rounded-xl border border-[#A7F3D0]">
                <span className="text-[10px] text-[#7A786E] block">Safety Score</span>
                <strong className="text-base font-extrabold text-[#2D5A27]">
                  {simResult.safetyScore}/100
                </strong>
              </div>

              <div className="bg-white/80 p-2.5 rounded-xl border border-[#A7F3D0]">
                <span className="text-[10px] text-[#7A786E] block">Spoilage Risk</span>
                <strong className="text-base font-extrabold text-[#D97706]">
                  {simResult.spoilageRiskScore}%
                </strong>
              </div>

              <div className="bg-white/80 p-2.5 rounded-xl border border-[#A7F3D0]">
                <span className="text-[10px] text-[#7A786E] block">Shelf Life Left</span>
                <strong className="text-base font-extrabold text-[#2D3129]">
                  {simResult.estimatedRemainingShelfLifeDays} d
                </strong>
              </div>
            </div>

            <p className="text-xs text-[#1E3A1D] leading-relaxed">
              👉 {simResult.recommendedAction}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] font-bold text-xs transition"
            >
              Cancel
            </button>
            <button
              onClick={handleApplyToBatch}
              className="flex-1 py-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white font-bold text-xs transition shadow-sm"
            >
              Apply Simulated Conditions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
