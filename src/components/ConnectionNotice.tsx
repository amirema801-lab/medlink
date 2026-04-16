import React from 'react';
import { TriangleAlert, WifiOff, Loader2 } from 'lucide-react';
import { isMockConfig } from '../firebase';

export const ConnectionNotice: React.FC = () => {
  if (!isMockConfig) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-lg max-w-sm">
        <div className="flex items-start gap-3">
          <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
            <TriangleAlert className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-amber-900">Backend Pending Setup</h3>
            <p className="text-xs text-amber-700 mt-1 leading-relaxed">
              The Firebase project is still being provisioned. Features like login and data saving are currently in "Mock Mode".
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-200/50 text-[10px] font-medium text-amber-800">
                <Loader2 className="w-3 h-3 animate-spin" />
                Provisioning...
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OfflineOverlay: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-70">
      <div className="bg-slate-100 p-6 rounded-3xl">
        <WifiOff className="w-12 h-12 text-slate-400" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-medium text-slate-900">Database Connection Not Ready</h3>
        <p className="text-sm text-slate-500 max-w-xs mx-auto">
          We're finalizing your healthcare hub's secure data storage. This will automatically refresh when ready.
        </p>
      </div>
    </div>
  );
};
