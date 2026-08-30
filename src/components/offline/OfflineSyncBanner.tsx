import React from 'react';
import { useApp } from '../../context/AppContext';
import { WifiOff, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

export const OfflineSyncBanner: React.FC = () => {
  const { isOffline, pendingOfflineRecords, syncPendingRecords, syncState } = useApp();

  if (!isOffline && pendingOfflineRecords.length === 0) return null;

  return (
    <div className="bg-[#1E3A1D] text-white px-4 py-2.5 shadow-md flex items-center justify-between text-xs transition-all animate-fadeIn">
      <div className="flex items-center gap-2">
        {isOffline ? (
          <div className="flex items-center gap-1.5 text-[#FDE68A] font-bold">
            <WifiOff className="w-4 h-4 text-[#F59E0B]" />
            <span>Offline Edge Mode Active</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-[#A7F3D0] font-bold">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            <span>Online Backhaul Reconnected</span>
          </div>
        )}

        <span className="text-white/80 hidden sm:inline text-[11px]">
          ({pendingOfflineRecords.length} records cryptographically signed locally)
        </span>
      </div>

      <button
        onClick={syncPendingRecords}
        disabled={syncState === 'SYNCING'}
        className="px-3 py-1 bg-white/15 hover:bg-white/25 rounded-lg text-white font-bold text-xs flex items-center gap-1.5 transition disabled:opacity-50"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${syncState === 'SYNCING' ? 'animate-spin' : ''}`} />
        <span>{syncState === 'SYNCING' ? 'Syncing...' : 'Sync Cloud Ledger'}</span>
      </button>
    </div>
  );
};
