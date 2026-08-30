import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ShieldCheck, AlertTriangle, RefreshCw, Thermometer, Clock, TrendingDown, ArrowRight } from 'lucide-react';

export const AISpoilagePredictionScreen: React.FC = () => {
  const { batches, selectedBatch, setSelectedBatch, runAIBatchAnalysis, isAnalyzingAI, openSimulatorForBatch } = useApp();
  const currentBatch = selectedBatch || batches[0];

  const handleAnalyze = async () => {
    if (currentBatch) {
      await runAIBatchAnalysis(currentBatch.batchCode);
    }
  };

  if (!currentBatch) {
    return <div className="p-8 text-center text-xs text-[#7A786E]">No batch available.</div>;
  }

  const analysis = currentBatch.smartRiskAnalysis;

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-[11px] font-bold border border-[#BFDBFE] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini AI Agritech Diagnostic</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">AI Spoilage & Shelf-Life Predictor</h1>
          <p className="text-xs text-[#7A786E]">
            Predictive modeling based on thermal excursions, transit stress, and produce respiration kinetics
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => openSimulatorForBatch(currentBatch)}
            className="px-3.5 py-2 bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] font-bold text-xs rounded-xl border border-[#E8E6DA] transition"
          >
            Open Simulator
          </button>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzingAI}
            className="px-4 py-2 bg-[#2D5A27] hover:bg-[#1E3A1D] text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center gap-1.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzingAI ? 'animate-spin' : ''}`} />
            <span>{isAnalyzingAI ? 'Analyzing...' : 'Run Fresh AI Audit'}</span>
          </button>
        </div>
      </div>

      {/* Batch Switcher */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {batches.map((b) => (
          <button
            key={b.id}
            onClick={() => setSelectedBatch(b)}
            className={`px-3.5 py-2 rounded-2xl border text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
              currentBatch.id === b.id
                ? 'bg-[#2D5A27] text-white border-[#2D5A27]'
                : 'bg-white text-[#2D3129] border-[#E8E6DA] hover:border-[#4A7C44]'
            }`}
          >
            <span>#{b.batchCode}</span>
            <span className="opacity-80 font-normal">({b.produceName.split(' ')[0]})</span>
          </button>
        ))}
      </div>

      {/* Primary Score Board */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs text-center space-y-1">
          <span className="text-xs text-[#7A786E] font-bold uppercase tracking-wider">Safety Score</span>
          <div className="text-3xl font-black text-[#2D5A27]">{currentBatch.safetyScore}/100</div>
          <span className="text-[11px] text-[#7A786E]">Cold-Chain Integrity Index</span>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs text-center space-y-1">
          <span className="text-xs text-[#7A786E] font-bold uppercase tracking-wider">Spoilage Risk Probability</span>
          <div className="text-3xl font-black text-[#D97706]">{currentBatch.spoilageRiskScore}%</div>
          <span className="text-[11px] text-[#7A786E]">Next 48 Hours Projection</span>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs text-center space-y-1">
          <span className="text-xs text-[#7A786E] font-bold uppercase tracking-wider">Est. Remaining Shelf Life</span>
          <div className="text-3xl font-black text-[#2D3129]">{currentBatch.estimatedRemainingShelfLifeDays} Days</div>
          <span className="text-[11px] text-[#7A786E]">Under Current Conditions</span>
        </div>
      </div>

      {/* AI Recommendations & Insights */}
      <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 sm:p-6 shadow-xs space-y-4">
        <h3 className="font-extrabold text-sm text-[#2D3129] uppercase tracking-wider">
          Actionable Storage & Logistics Recommendations
        </h3>

        <div className="space-y-2.5 text-xs">
          {currentBatch.aiRecommendations?.map((rec, i) => (
            <div key={i} className="p-3.5 rounded-2xl bg-[#FDFCF8] border border-[#E8E6DA] flex items-start gap-3">
              <span className="w-5 h-5 rounded-lg bg-[#EBF7EE] text-[#2D5A27] font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <p className="text-[#2D3129] leading-relaxed font-medium">{rec}</p>
            </div>
          ))}
        </div>

        {analysis && (
          <div className="pt-3 border-t border-[#E8E6DA] text-xs text-[#7A786E] flex justify-between items-center">
            <span>Thermal Compliance: <strong className="text-[#2D5A27]">{analysis.temperatureCompliancePct}%</strong></span>
            <span className="italic">{analysis.disclaimer}</span>
          </div>
        )}
      </div>
    </div>
  );
};
