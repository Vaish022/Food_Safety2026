import React from 'react';
import { useApp } from '../../context/AppContext';
import { StorageUnit } from '../../types';
import {
  Thermometer,
  Droplets,
  Sun,
  Battery,
  ShieldCheck,
  AlertTriangle,
  DoorOpen,
  DoorClosed,
  Activity,
  Layers,
  Zap
} from 'lucide-react';

export const StorageMonitorScreen: React.FC = () => {
  const { storageUnits, selectedStorageUnit, setSelectedStorageUnit } = useApp();

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-6xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">Micro-Solar Cold Storage Rooms</h1>
        <p className="text-xs text-[#7A786E]">
          Real-time IoT telemetry, thermal compliance, solar generation, and battery autonomy
        </p>
      </div>

      {/* Storage Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {storageUnits.map((unit) => {
          const isSafe = unit.status === 'SAFE';
          return (
            <div
              key={unit.id}
              className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs hover:border-[#2D5A27] transition space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2.5 py-1 bg-[#F2F1E9] text-[#2D3129] rounded-lg border border-[#E8E6DA]">
                    {unit.type}
                  </span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                    isSafe ? 'bg-[#ECFDF5] text-[#2D5A27] border-[#A7F3D0]' : 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
                  }`}>
                    {unit.status}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-[#2D3129] leading-tight">
                  {unit.name}
                </h3>
                <p className="text-xs text-[#7A786E] mt-0.5">📍 {unit.location}</p>
              </div>

              {/* Temperature & Humidity */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA]">
                  <div className="flex items-center gap-1.5 text-[#2D5A27] font-bold mb-1">
                    <Thermometer className="w-4 h-4" />
                    <span>{unit.currentTemp}°C</span>
                  </div>
                  <span className="text-[10px] text-[#7A786E] block">Target: {unit.targetTemp}°C</span>
                </div>

                <div className="bg-[#FDFCF8] p-3 rounded-2xl border border-[#E8E6DA]">
                  <div className="flex items-center gap-1.5 text-[#1E40AF] font-bold mb-1">
                    <Droplets className="w-4 h-4" />
                    <span>{unit.currentHumidity}%</span>
                  </div>
                  <span className="text-[10px] text-[#7A786E] block">Target: {unit.targetHumidity}%</span>
                </div>
              </div>

              {/* Power & Solar Subsystem */}
              <div className="bg-[#F9F8F3] p-3 rounded-2xl border border-[#E8E6DA] space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#7A786E] flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-[#D97706]" /> Solar PV:
                  </span>
                  <strong className="text-[#2D3129]">{unit.solarGenerationWatts} W</strong>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-[#7A786E] flex items-center gap-1">
                    <Battery className="w-3.5 h-3.5 text-[#2D5A27]" /> Battery Reserve:
                  </span>
                  <strong className="text-[#2D5A27]">{unit.batteryPct}% ({unit.remainingBackupHours} hrs)</strong>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-[#7A786E] flex items-center gap-1">
                    {unit.doorStatus === 'CLOSED' ? <DoorClosed className="w-3.5 h-3.5 text-[#2D5A27]" /> : <DoorOpen className="w-3.5 h-3.5 text-[#DC2626]" />}
                    Door Status:
                  </span>
                  <span className={`font-bold ${unit.doorStatus === 'CLOSED' ? 'text-[#2D5A27]' : 'text-[#DC2626]'}`}>
                    {unit.doorStatus}
                  </span>
                </div>
              </div>

              {/* Load Capacity Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-[#7A786E] mb-1">
                  <span>Current Load</span>
                  <strong>{unit.currentLoadKg} / {unit.capacityMetricTons * 1000} kg</strong>
                </div>
                <div className="w-full h-2 bg-[#E8E6DA] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2D5A27] rounded-full"
                    style={{ width: `${(unit.currentLoadKg / (unit.capacityMetricTons * 1000)) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
