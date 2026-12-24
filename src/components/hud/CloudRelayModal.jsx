import React, { useEffect } from 'react';
import { X, Radio, Wifi, WifiOff, RefreshCw, Ship, Anchor, Clock } from 'lucide-react';
import { aisClient } from '../../services/aisClient';

function formatSyncAge(lastSyncTime) {
  if (!lastSyncTime) return 'Just now';
  const ts = typeof lastSyncTime === 'number'
    ? (lastSyncTime > 1e11 ? lastSyncTime : lastSyncTime * 1000)
    : new Date(lastSyncTime).getTime();
  if (!Number.isFinite(ts) || ts <= 0) return 'Recent';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 15) return 'Just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  return `${Math.floor(diffMin / 60)}h ago`;
}

export default function CloudRelayModal({
  isOpen,
  onClose,
  feedMode,
  latency = 0,
  vesselCount = 0,
  greatLakesCount = 0,
  lastSyncTime = null
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isLive = feedMode === 'LIVE_RELAY';
  const isConnecting = feedMode === 'CONNECTING';

  const statusConfig = isLive
    ? {
        boxClass: 'bg-green-950/40 border-green-500/40 text-green-300',
        badgeClass: 'bg-green-500/20 text-green-300',
        badgeText: 'Live',
        title: 'Live Ship Updates Active',
        description: 'Ship locations and movement trails are updating automatically as signals arrive.',
        Icon: Wifi,
        iconClass: 'text-green-400 animate-pulse',
      }
    : isConnecting
    ? {
        boxClass: 'bg-amber-950/40 border-amber-500/40 text-amber-300',
        badgeClass: 'bg-amber-500/20 text-amber-300 animate-pulse',
        badgeText: 'Waking up',
        title: 'Connecting to Live Feed...',
        description: 'First connection can take 30–50 seconds while the server wakes up. Recent ship positions are shown in the meantime.',
        Icon: Wifi,
        iconClass: 'text-amber-400 animate-pulse',
      }
    : {
        boxClass: 'bg-gray-800/40 border-gray-600/40 text-gray-300',
        badgeClass: 'bg-gray-700/60 text-gray-300',
        badgeText: 'Saved',
        title: 'Showing Saved Positions',
        description: 'Displaying the most recent saved fleet positions (updated every 15 minutes). Click Reconnect below to resume live tracking.',
        Icon: WifiOff,
        iconClass: 'text-gray-400',
      };

  const StatusIcon = statusConfig.Icon;

  const handleReconnect = () => {
    aisClient.connectCloudRelay();
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs font-mono text-xs p-4 select-none animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1a1e27] text-[#e0e4ec] border border-tactical-borderDark/80 rounded-lg shadow-2xl w-full max-w-md overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-[#14171f] px-4 py-3 border-b border-tactical-borderDark/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-tactical-orange" />
            <span className="font-bold tracking-wide text-sm text-white">Connection Status</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close connection status"
            className="text-gray-400 hover:text-white p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col gap-3.5">
          {/* Plain-English Status Banner */}
          <div className={`p-3 rounded border flex items-start justify-between gap-3 ${statusConfig.boxClass}`}>
            <div className="flex items-start gap-2.5 min-w-0">
              <StatusIcon className={`w-4 h-4 shrink-0 mt-0.5 ${statusConfig.iconClass}`} />
              <div>
                <div className="font-bold text-xs">{statusConfig.title}</div>
                <div className="text-[11px] opacity-85 mt-1 leading-relaxed">
                  {statusConfig.description}
                </div>
              </div>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${statusConfig.badgeClass}`}>
              {statusConfig.badgeText}
            </span>
          </div>

          {/* Live Fleet Summary Cards */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#12151c] border border-gray-800 rounded p-2.5">
              <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-1">
                <Ship className="w-3 h-3 text-tactical-orange" />
                <span>Ships shown</span>
              </div>
              <div className="text-sm font-bold text-white">
                {vesselCount.toLocaleString()}
              </div>
            </div>

            <div className="bg-[#12151c] border border-gray-800 rounded p-2.5">
              <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-1">
                <Anchor className="w-3 h-3 text-sky-400" />
                <span>Great Lakes</span>
              </div>
              <div className="text-sm font-bold text-white">
                {greatLakesCount.toLocaleString()}
              </div>
            </div>

            <div className="bg-[#12151c] border border-gray-800 rounded p-2.5">
              <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-1">
                <Clock className="w-3 h-3 text-emerald-400" />
                <span>{isLive ? 'Response' : 'Updated'}</span>
              </div>
              <div className="text-sm font-bold text-white">
                {isLive ? `${latency} ms` : formatSyncAge(lastSyncTime)}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#14171f] px-4 py-3 border-t border-tactical-borderDark/60 flex items-center justify-between gap-2 flex-wrap">
          <div className="text-[10px] text-gray-400">
            Data:{' '}
            <a href="https://openwaters.io/ais/" target="_blank" rel="noreferrer" className="underline hover:text-gray-200">
              Open Waters AIS
            </a>
            {' · '}
            <a href="https://www.aishub.net" target="_blank" rel="noreferrer" className="underline hover:text-gray-200">
              AISHub
            </a>
          </div>
          <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded text-[11px] text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={handleReconnect}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded text-[11px] font-bold text-white bg-tactical-orange hover:bg-[#e03d07] shadow-sm transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isConnecting ? 'animate-spin' : ''}`} />
            <span>{isLive ? 'Refresh Feed' : isConnecting ? 'Retry Connection' : 'Reconnect Live Feed'}</span>
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}
