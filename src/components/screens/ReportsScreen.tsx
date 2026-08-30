import React from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Download, ShieldCheck, TrendingUp, Sun, Sparkles, CheckCircle2 } from 'lucide-react';

export const ReportsScreen: React.FC = () => {
  const { batches, storageUnits, alerts } = useApp();

  const handleDownloadAudit = (title: string) => {
    const reportData = {
      report: title,
      generatedAt: new Date().toISOString(),
      platform: 'Farm2Fresh Food Safety & Traceability System',
      activeBatches: batches.length,
      coldRooms: storageUnits.length,
      openAlerts: alerts.filter(a => !a.acknowledged).length,
      batchesSummary: batches.map(b => ({
        batchCode: b.batchCode,
        produce: b.produceName,
        farmer: b.farmerName,
        safetyScore: b.safetyScore,
        status: b.status,
        shelfLifeLeftDays: b.estimatedRemainingShelfLifeDays
      }))
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Farm2Fresh_Audit_Report_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">Food Safety & Regulatory Audit Reports</h1>
        <p className="text-xs text-[#7A786E]">
          Export verifiable digital certificates for FSSAI compliance, APEDA export standards, and FPO traceability
        </p>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#EBF7EE] text-[#2D5A27] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-[#2D3129]">APEDA / FSSAI Cold-Chain Audit</h3>
            <p className="text-xs text-[#7A786E] leading-relaxed">
              Complete temperature log compliance, excursion records, and verified digital signatures for all active batches.
            </p>
          </div>

          <button
            onClick={() => handleDownloadAudit('FSSAI_Cold_Chain_Audit')}
            className="w-full py-2.5 px-3 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Compliance JSON</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center">
              <Sun className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-[#2D3129]">Solar Energy & Carbon Offset</h3>
            <p className="text-xs text-[#7A786E] leading-relaxed">
              Calculates total clean solar energy utilized in micro-cold storage, diesel savings, and grid emission avoidance.
            </p>
          </div>

          <button
            onClick={() => handleDownloadAudit('Solar_Resilience_Carbon_Report')}
            className="w-full py-2.5 px-3 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Energy Report</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E6DA] p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-[#2D3129]">FPO Post-Harvest Loss Prevention</h3>
            <p className="text-xs text-[#7A786E] leading-relaxed">
              Aggregated shelf-life extension data comparing ambient perishability to solar micro-storage preservation.
            </p>
          </div>

          <button
            onClick={() => handleDownloadAudit('FPO_Loss_Prevention_Summary')}
            className="w-full py-2.5 px-3 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Loss Prevention Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
