import { useState } from 'react';
import { ToggleLeft, ToggleRight, Shield, Save } from 'lucide-react';
import { TopNav } from '../components/layout/Sidebar';
import { Tag } from '../components/ui/Badges';
import { GradientButton } from '../components/ui/GradientButton';

export default function Settings() {
  const [biometricSync, setBiometricSync] = useState(true);
  const [aiAnalysis, setAiAnalysis] = useState(true);
  const [realtimeAlerts, setRealtimeAlerts] = useState(false);
  const [successSaved, setSuccessSaved] = useState(false);

  const handleSave = () => {
    setSuccessSaved(true);
    setTimeout(() => setSuccessSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <TopNav
        title="Account & Calibration Settings"
        subtitle="Configure device integrations and AI Relapse Engine preferences"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Biometrics calibration */}
          <div className="card p-6 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-serif text-gray-800">Biometric Sync Calibration</h3>
              <p className="text-xs text-gray-500">Enable raw telemetry from certified wearables</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-primary font-bold">
                    ⌚
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-800">Apple HealthKit Integration</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">HRV, resting heart rate, deep sleep tracker</p>
                  </div>
                </div>
                <button onClick={() => setBiometricSync(!biometricSync)} className="text-primary">
                  {biometricSync ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-gray-400" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                    🤖
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-800">Google Fit Synchronization</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Step telemetry and overall cardio index</p>
                  </div>
                </div>
                <Tag variant="gray">Available</Tag>
              </div>
            </div>
          </div>

          {/* AI Relapse Engine Calibration */}
          <div className="card p-6 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-serif text-gray-800">AI Relapse Model Calibration</h3>
              <p className="text-xs text-gray-500">Fine-tune behavioral analysis and alert sensitivity thresholds</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl">
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">Continuous Risk Score Predication</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Sync predictions from sleep cycles, HR and stress biomarkers every 2h</p>
                </div>
                <button onClick={() => setAiAnalysis(!aiAnalysis)} className="text-primary">
                  {aiAnalysis ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-gray-400" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl">
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">Urgent Peer Intervention Recommendations</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Let matches form automatically on recovery milestones</p>
                </div>
                <button onClick={() => setRealtimeAlerts(!realtimeAlerts)} className="text-primary">
                  {realtimeAlerts ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-gray-400" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <span className="text-xs text-gray-400">Model: CogniSync-v2.1-Resilience</span>
              <GradientButton size="sm" onClick={handleSave} className="flex items-center gap-1.5">
                <Save className="w-4 h-4" /> {successSaved ? 'Settings Saved!' : 'Save Calibration Options'}
              </GradientButton>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="space-y-6">
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-gray-800 text-sm">Security & Privacy Protocol</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-sans">
              CogniSync platforms strictly observe HIPAA, GDPR, and CCR regulations. All biometric streams are encrypted at rest and in transit.
            </p>
            <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl space-y-1">
              <h4 className="text-xs font-bold text-indigo-950 font-serif">Encrypted Video Rooms</h4>
              <p className="text-[10px] text-indigo-900 leading-normal">
                Video channels utilize WebRTC E2EE tunnels. Session summaries are stored locally and accessible exclusively via patient EMR credentialing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
