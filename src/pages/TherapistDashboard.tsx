import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, Brain, Search, Sparkles, ArrowRight,
  Filter, ShieldAlert, Eye, HeartHandshake
} from 'lucide-react';
import { TopNav } from '../components/layout/Sidebar';
import { MiniScoreRing } from '../components/ui/ScoreRing';
import { RiskBadge, Tag, IconBadge } from '../components/ui/Badges';
import { GradientButton } from '../components/ui/GradientButton';
import {
  patients,
  highRiskAlerts,
  upcomingAppointments,
  aiSessionSummaries,
  peerMatches
} from '../data/mockData';

export default function TherapistDashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [expandedSummary, setExpandedSummary] = useState<string | null>(null);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = filterRisk === 'all' || patient.risk === filterRisk;
    return matchesSearch && matchesRisk;
  });

  const toggleSummary = (id: string) => {
    setExpandedSummary(prev => prev === id ? null : id);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome & Overview Header */}
      <TopNav
        title="Therapist Control Center"
        subtitle="Dr. Priya Sharma • Recovery & Neuro-Stability Department"
      />

      {/* High-Risk Alerts Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-500" />
          <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            High-Risk Biometric Alerts
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {highRiskAlerts.map((alert, index) => (
            <div
              key={index}
              className="card p-5 border-l-4 border-l-danger flex gap-4 items-start"
            >
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold flex-shrink-0">
                {alert.patient.avatar}
              </div>
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-gray-800 text-sm truncate">{alert.patient.name}</h4>
                  <span className="text-xs text-gray-400">{alert.time}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {alert.alert}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <RiskBadge risk="high" />
                  <Tag variant="danger">Intervention Needed</Tag>
                  <button
                    onClick={() => navigate(`/session/${alert.patient.id}`)}
                    className="text-xs font-semibold text-primary hover:underline flex items-center gap-0.5 ml-auto"
                  >
                    Start Session <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Patients List & Sidebar panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Patient Directory */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-gray-800 text-lg">Active Patient Directory</h3>
                <p className="text-xs text-gray-500">Monitor overall progress metrics in real-time</p>
              </div>
              {/* Search + Filter */}
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-3 py-1.5 rounded-full border border-gray-200 text-xs focus:outline-none focus:border-primary w-40"
                  />
                </div>
                <div className="relative flex items-center">
                  <Filter className="w-4 h-4 text-gray-400 absolute left-2.5" />
                  <select
                    value={filterRisk}
                    onChange={(e) => setFilterRisk(e.target.value as any)}
                    className="pl-8 pr-3 py-1.5 rounded-full border border-gray-200 text-xs focus:outline-none focus:border-primary appearance-none cursor-pointer bg-white text-gray-600 font-semibold"
                  >
                    <option value="all">Risk: All</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List of Patients */}
            <div className="space-y-3">
              {filteredPatients.map(patient => (
                <div
                  key={patient.id}
                  className="p-4 rounded-2xl border border-gray-100 bg-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-card transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                      style={{ background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' }}
                    >
                      {patient.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">{patient.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{patient.program} • Age {patient.age}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Score</span>
                      <MiniScoreRing score={patient.score} />
                    </div>

                    <div className="flex flex-col items-start min-w-[90px]">
                      <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Risk Predictor</span>
                      <RiskBadge risk={patient.risk} />
                    </div>

                    <div className="flex flex-col items-start">
                      <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Last online</span>
                      <span className="text-xs text-gray-600 font-semimedium">{patient.lastCheckin}</span>
                    </div>

                    <GradientButton
                      size="sm"
                      variant="ghost"
                      onClick={() => navigate(`/session/${patient.id}`)}
                      className="flex items-center gap-1.5"
                    >
                      <Eye className="w-4 h-4" /> View
                    </GradientButton>
                  </div>
                </div>
              ))}

              {filteredPatients.length === 0 && (
                <div className="text-center py-8 text-gray-400 text-sm">
                  No active patients matched the selected filters.
                </div>
              )}
            </div>
          </div>

          {/* AI Session Summaries (collapsible) */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Recent AI-Generated Session Summaries
            </h3>
            <div className="space-y-3">
              {aiSessionSummaries.map((summary) => (
                <div key={summary.id} className="card p-4 space-y-3">
                  <div
                    onClick={() => toggleSummary(summary.id)}
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <IconBadge icon={<Brain className="w-4 h-4 text-white" />} size="sm" />
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">Session for {summary.patient.name}</h4>
                        <p className="text-xs text-gray-400">Date: {summary.date}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-primary hover:underline">
                      {expandedSummary === summary.id ? 'Hide Details ▴' : 'Show Details ▾'}
                    </span>
                  </div>

                  {expandedSummary === summary.id && (
                    <div className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs animate-fade-in">
                      <div>
                        <span className="font-bold text-gray-600 block mb-1">Key Discussion Points:</span>
                        <ul className="list-disc pl-4 space-y-1 text-gray-600">
                          {summary.keyPoints.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="font-bold text-gray-600 block mb-1">Follow-ups / Referrals:</span>
                        <ul className="list-disc pl-4 space-y-1 text-gray-600">
                          {summary.followUps.map((fu, i) => (
                            <li key={i}>{fu}</li>
                          ))}
                        </ul>
                        {summary.flags.length > 0 && (
                          <div className="mt-3">
                            <span className="font-bold text-red-600 block mb-1">AI Triggers Flagged:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {summary.flags.map((flag, idx) => (
                                <Tag key={idx} variant="danger">
                                  {flag}
                                </Tag>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Appointments, Recommended Interventions, Empathy Matcher */}
        <div className="space-y-6">
          {/* Upcoming appointments */}
          <div className="card p-5 space-y-4">
            <h3 className="font-extrabold text-gray-800 text-sm tracking-wider uppercase flex items-center justify-between">
              <span>Today's Sessions</span>
              <Calendar className="w-4 h-4 text-primary" />
            </h3>
            <div className="space-y-3">
              {upcomingAppointments.slice(0, 2).map((app, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 border border-gray-50">
                  <div className="text-center font-semibold bg-primary/5 py-1 px-2.5 rounded-lg flex-shrink-0 min-w-[70px]">
                    <div className="text-primary text-[10px] tracking-wider uppercase">Time</div>
                    <div className="text-gray-800 text-sm font-bold">{app.time}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 text-sm truncate">{app.patient.name}</h4>
                    <p className="text-xs text-gray-400 truncate">{app.type}</p>
                  </div>
                  <GradientButton size="sm" variant="outline" onClick={() => navigate(`/session/${app.patient.id}`)}>
                    Call
                  </GradientButton>
                </div>
              ))}
            </div>
          </div>

          {/* Intervention Recommender */}
          <div className="card p-5 space-y-4">
            <h3 className="font-extrabold text-gray-800 text-sm tracking-wider uppercase flex items-center justify-between">
              <span>AI Interventions</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[10px] font-bold text-red-700 tracking-wider uppercase">Urgent Call Recommended</span>
                  <Tag variant="danger">High</Tag>
                </div>
                <h4 className="font-extrabold text-gray-800 text-xs">Biometrics drop for Jordan Lee</h4>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Trigger automatic SMS breathing challenge & push a clinical phone call.
                </p>
                <GradientButton size="sm" onClick={() => navigate('/session/p002')} className="w-full mt-1.5">
                  Call Jordan
                </GradientButton>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[10px] font-bold text-amber-700 tracking-wider uppercase">Trigger Assessment</span>
                  <Tag variant="warning">Medium</Tag>
                </div>
                <h4 className="font-extrabold text-gray-800 text-xs text-amber-900">Stress exposure checklist</h4>
                <p className="text-[11px] text-amber-950/80 leading-relaxed font-sans">
                  Deliver the "Workplace Trigger Management" template directly to Alex Rivera's app.
                </p>
                <button className="text-xs font-bold text-primary hover:underline block pt-0.5">
                  Send Intervention Template
                </button>
              </div>
            </div>
          </div>

          {/* Empathy Peer Matching Panel */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-gray-700" />
              <h3 className="font-bold text-gray-800 text-sm">AI Empathy Peer Matcher</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Synthetically matches patients in related pathways to form private cohort groups.
            </p>

            <div className="space-y-3 pt-1">
              {peerMatches.map((match, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold font-serif"
                      style={{ background: 'linear-gradient(135deg, #8B7CF7, #5FA8FF)' }}
                    >
                      {match.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-gray-800">{match.name}</h4>
                      <p className="text-[10px] text-gray-400">{match.program} • {match.sobrietyDays}d sober</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[11px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                      {match.compatibility}% sync
                    </span>
                    <GradientButton size="sm" className="px-3 py-1 text-[10px]" style={{ minHeight: 'auto' }}>
                      Match
                    </GradientButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
