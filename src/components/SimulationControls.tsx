import React from 'react';
import { useApp } from '../context/AppContext';
import { Zap, ThermometerSnowflake, DoorOpen, RotateCcw, Sparkles } from 'lucide-react';

export const SimulationControls: React.FC = () => {
  const {
    simulationMode,
    toggleSimulationPowerOutage,
    toggleSimulationTempSpike,
    toggleSimulationDoorOpen,
    resetAllSimulations
  } = useApp();

  const isAnyActive =
    simulationMode.isPowerOutageSimulated ||
    simulationMode.isTempSpikeSimulated ||
    simulationMode.isDoorOpenSimulated;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 bg-[#1E3A1D]/90 backdrop-blur-md text-white px-3 sm:px-4 py-2 rounded-full shadow-2xl border border-white/20 flex items-center gap-1.5 sm:gap-3 text-xs max-w-[95vw] overflow-x-auto">
      <div className="flex items-center gap-1 text-[11px] font-bold text-[#A7F3D0] pr-1.5 border-r border-white/20 whitespace-nowrap">
        <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
        <span className="hidden sm:inline">Demo Lab</span>
      </div>

      <button
        onClick={toggleSimulationPowerOutage}
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition flex items-center gap-1 whitespace-nowrap ${
          simulationMode.isPowerOutageSimulated
            ? 'bg-[#DC2626] text-white shadow-xs'
            : 'bg-white/10 hover:bg-white/20 text-white/90'
        }`}
        title="Simulate Grid Power Outage to test Solar & Battery Fallback"
      >
        <Zap className="w-3 h-3" />
        <span>Power Cut {simulationMode.isPowerOutageSimulated ? '🔴' : ''}</span>
      </button>

      <button
        onClick={toggleSimulationTempSpike}
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition flex items-center gap-1 whitespace-nowrap ${
          simulationMode.isTempSpikeSimulated
            ? 'bg-[#D97706] text-white shadow-xs'
            : 'bg-white/10 hover:bg-white/20 text-white/90'
        }`}
        title="Simulate +5°C Heat Spike to trigger Spoilage Risk Warning"
      >
        <ThermometerSnowflake className="w-3 h-3" />
        <span>Temp Spike {simulationMode.isTempSpikeSimulated ? '🟡' : ''}</span>
      </button>

      <button
        onClick={toggleSimulationDoorOpen}
        className={`px-2.5 py-1 rounded-full text-xs font-bold transition flex items-center gap-1 whitespace-nowrap ${
          simulationMode.isDoorOpenSimulated
            ? 'bg-[#7C3AED] text-white shadow-xs'
            : 'bg-white/10 hover:bg-white/20 text-white/90'
        }`}
        title="Simulate Cold Room Door Left Open"
      >
        <DoorOpen className="w-3 h-3" />
        <span>Door Open {simulationMode.isDoorOpenSimulated ? '🟣' : ''}</span>
      </button>

      {isAnyActive && (
        <button
          onClick={resetAllSimulations}
          className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white transition ml-1"
          title="Reset All Live Simulations"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
