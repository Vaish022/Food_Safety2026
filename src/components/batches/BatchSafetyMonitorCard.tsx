import React from 'react';
import { ProduceBatch } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  Thermometer,
  Droplets,
  Sun,
  Battery,
  Clock,
  QrCode,
  ArrowRight,
  TrendingDown,
  Sparkles,
  Sliders,
  Share2
} from 'lucide-react';

interface BatchSafetyMonitorCardProps {
  batch: ProduceBatch;
  onSelect?: () => void;
  onOpenSimulator?: () => void;
  onOpenHandover?: () => void;
}

export const BatchSafetyMonitorCard: React.FC<BatchSafetyMonitorCardProps> = ({
  batch,
  onSelect,
  onOpenSimulator,
  onOpenHandover
}) => {
  const { t } = useApp();

  const isSafe = batch.status === 'SAFE';
  const isWarning = batch.status === 'WARNING';
  const isCritical = batch.status === 'CRITICAL';

  const badgeColor = isSafe
    ? 'bg-[#ECFDF5] text-[#2D5A27] border-[#A7F3D0]'
    : isWarning
    ? 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
    : 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]';

  const StatusIcon = isSafe ? ShieldCheck : isWarning ? AlertTriangle : AlertOctagon;

  return (
    <div className="bg-white rounded-3xl border border-[#E8E6DA] p-4 sm:p-5 shadow-xs hover:shadow-md transition-all hover:border-[#4A7C44] flex flex-col justify-between space-y-4">
      {/* Top row: Badge, Code, Produce Name */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#F2F1E9] text-[#2D3129] rounded-lg border border-[#E8E6DA]">
            #{batch.batchCode}
          </span>
          
          <div className={`px-2.5 py-1 rounded-full border text-[11px] font-bold flex items-center gap-1 ${badgeColor}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{batch.status} ({batch.safetyScore}/100)</span>
          </div>
        </div>

        <h3 className="font-extrabold text-base sm:text-lg text-[#2D3129] leading-tight">
          {batch.produceName}
        </h3>
        <p className="text-xs text-[#7A786E] mt-0.5">
          {batch.variety} • {batch.farmerName} ({batch.farmerFPO})
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-[#FDFCF8] p-2.5 rounded-2xl border border-[#E8E6DA] flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#EBF7EE] text-[#2D5A27] flex items-center justify-center shrink-0">
            <Thermometer className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-[#7A786E] block">Temp</span>
            <strong className="text-xs text-[#2D3129]">{batch.currentTemp}°C</strong>
            <span className="text-[9px] text-[#7A786E] block">({batch.targetMinTemp}°–{batch.targetMaxTemp}°C)</span>
          </div>
        </div>

        <div className="bg-[#FDFCF8] p-2.5 rounded-2xl border border-[#E8E6DA] flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-[#7A786E] block">Est. Shelf Life</span>
            <strong className="text-xs text-[#2D3129]">{batch.estimatedRemainingShelfLifeDays} days</strong>
            <span className="text-[9px] text-[#7A786E] block">Risk: {batch.spoilageRiskScore}%</span>
          </div>
        </div>
      </div>

      {/* Storage and Power Status Bar */}
      <div className="bg-[#F9F8F3] p-2.5 rounded-2xl border border-[#E8E6DA] text-[11px] flex items-center justify-between">
        <span className="text-[#7A786E] truncate max-w-[140px]">
          📍 {batch.storageUnitName.split(' ')[0]} {batch.storageUnitName.split(' ')[1]}
        </span>
        <div className="flex items-center gap-1.5 font-semibold text-[#2D5A27]">
          <Sun className="w-3.5 h-3.5 text-[#D97706]" />
          <span>{batch.solarBatteryPct}% Reserve</span>
        </div>
      </div>

      {/* Primary Risk or Advice */}
      {batch.primaryRiskFactor && (
        <div className="text-[11px] text-[#7A786E] italic bg-[#FDFCF8] p-2 rounded-xl border border-[#E8E6DA] line-clamp-1">
          ⚠️ {batch.primaryRiskFactor}
        </div>
      )}

      {/* Action Footer Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#E8E6DA]">
        <button
          onClick={onOpenSimulator}
          className="py-2 px-2.5 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] text-xs font-bold transition flex items-center justify-center gap-1.5 border border-[#E8E6DA]"
        >
          <Sliders className="w-3.5 h-3.5 text-[#4A7C44]" />
          <span>Simulate</span>
        </button>

        <button
          onClick={onSelect}
          className="py-2 px-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
        >
          <span>View Journey</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
