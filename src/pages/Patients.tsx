import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, UserPlus, PhoneCall } from 'lucide-react';
import { TopNav } from '../components/layout/Sidebar';
import { MiniScoreRing } from '../components/ui/ScoreRing';
import { RiskBadge, Tag } from '../components/ui/Badges';
import { GradientButton } from '../components/ui/GradientButton';
import { patients } from '../data/mockData';

export default function Patients() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filtered = patients.filter(p => {
    const sMatch = p.name.toLowerCase().includes(search.toLowerCase()) || p.program.toLowerCase().includes(search.toLowerCase());
    const rMatch = riskFilter === 'all' || p.risk === riskFilter;
    return sMatch && rMatch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <TopNav
        title="Patient Directory"
        subtitle="Manage cognitive diagnostics and biosensor calibration Profiles"
      />

      <div className="card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-serif text-gray-800">Your Case Load</h3>
            <p className="text-xs text-text-secondary">{filtered.length} active patients under management</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search case file..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-gray-200 rounded-full text-xs focus:outline-none focus:border-primary w-full sm:w-48 bg-white"
              />
            </div>
            <select
              value={riskFilter}
              onChange={e => setRiskFilter(e.target.value as any)}
              className="px-4 py-2 rounded-full border border-gray-200 text-xs focus:outline-none focus:border-primary bg-white text-gray-600 font-semibold cursor-pointer"
            >
              <option value="all">Risk Level: All</option>
              <option value="high">High Risk Alert</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>

            <GradientButton size="sm" className="flex items-center gap-1.5">
              <UserPlus className="w-4 h-4" /> Add Patient
            </GradientButton>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs font-bold text-gray-400 uppercase">
                <th className="pb-3 pl-2">Patient Profile</th>
                <th className="pb-3 text-center">Stability Score</th>
                <th className="pb-3">Biosensor Sync</th>
                <th className="pb-3">Clinical Risk</th>
                <th className="pb-3">Last Active Checkin</th>
                <th className="pb-3 text-right pr-2">Clinical Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-xs text-gray-700">
              {filtered.map(patient => (
                <tr key={patient.id} className="hover:bg-gray-50/50 transition-all">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center font-bold text-primary font-serif border border-primary/10">
                        {patient.avatar}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-gray-800">{patient.name}</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">{patient.program} • {patient.age} y/o</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-center">
                    <div className="inline-block">
                      <MiniScoreRing score={patient.score} size={36} />
                    </div>
                  </td>
                  <td className="py-4">
                    {patient.wearableSync ? (
                      <Tag variant="success">✓ Apple HealthKit</Tag>
                    ) : (
                      <Tag variant="gray">No Sync Connected</Tag>
                    )}
                  </td>
                  <td className="py-4">
                    <RiskBadge risk={patient.risk} />
                  </td>
                  <td className="py-4">{patient.lastCheckin}</td>
                  <td className="py-4 text-right pr-2">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => navigate(`/session/${patient.id}`)}
                        className="p-2.5 rounded-full hover:bg-primary/5 text-primary hover:scale-105 transition-all text-xs outline-none"
                        title="View Session"
                      >
                        <Eye className="w-4.5 h-4.5" />
                      </button>
                      <button
                        className="p-2.5 rounded-full hover:bg-green-50 text-green-600 hover:scale-105 transition-all text-xs outline-none"
                        title="Call Patient"
                      >
                        <PhoneCall className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-10 text-gray-400 text-sm">
              No patients match the search criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
