import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sun, Battery, Zap, Activity, ShieldCheck, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const SolarPowerMonitorScreen: React.FC = () => {
  const { storageUnits, simulationMode } = useApp();

  const totalSolarWatts = storageUnits.reduce((acc, u) => acc + u.solarGenerationWatts, 0);
  const avgBattery = Math.round(storageUnits.reduce((acc, u) => acc + u.batteryPct, 0) / storageUnits.length);

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">Solar Power & Grid Resilience</h1>
        <p className="text-xs text-[#7A786E]">
          Micro-solar generation telemetry, off-grid storage autonomy, and battery health analytics
        </p>
      </div>

      {/* Aggregate Power Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center shrink-0">
            <Sun className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-[#7A786E] font-bold block">Live Solar PV Generation</span>
            <strong className="text-2xl font-black text-[#2D3129]">{totalSolarWatts} W</strong>
            <span className="text-[10px] text-[#2D5A27] block font-semibold">100% Green Energy</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] text-[#2D5A27] flex items-center justify-center shrink-0">
            <Battery className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-[#7A786E] font-bold block">Average Battery Bank</span>
            <strong className="text-2xl font-black text-[#2D3129]">{avgBattery}%</strong>
            <span className="text-[10px] text-[#7A786E] block font-semibold">LiFePO4 Chemistry</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-[#7A786E] font-bold block">Grid Power Resilience</span>
            <strong className="text-2xl font-black text-[#2D3129]">
              {simulationMode.isPowerOutageSimulated ? 'OFFLINE (SOLAR)' : 'GRID + SOLAR'}
            </strong>
            <span className="text-[10px] text-[#2D5A27] block font-semibold">Automatic Fallback</span>
          </div>
        </div>
      </div>

      {/* Unit Level Breakdowns */}
      <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 sm:p-6 shadow-xs space-y-4">
        <h3 className="font-extrabold text-sm text-[#2D3129] uppercase tracking-wider">
          Chamber Power Subsystems
        </h3>

        <div className="space-y-3">
          {storageUnits.map((u) => (
            <div key={u.id} className="p-4 rounded-2xl bg-[#FDFCF8] border border-[#E8E6DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <h4 className="font-bold text-sm text-[#2D3129]">{u.name}</h4>
                <p className="text-[#7A786E] text-[11px] mt-0.5">
                  Type: {u.type} • Primary Power: {u.powerSource}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-[10px] text-[#7A786E] block">Solar Generation</span>
                  <strong className="text-xs text-[#2D3129]">{u.solarGenerationWatts} W</strong>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-[#7A786E] block">Battery Backup</span>
                  <strong className="text-xs text-[#2D5A27]">{u.batteryPct}% ({u.remainingBackupHours}h)</strong>
                </div>

                <div className="px-2.5 py-1 rounded-xl bg-[#EBF7EE] text-[#2D5A27] font-bold text-[11px] border border-[#A7F3D0]">
                  Active
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
