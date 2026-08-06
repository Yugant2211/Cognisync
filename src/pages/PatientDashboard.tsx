import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart, Activity, Moon, Footprints, Brain, Calendar, Flame,
  Play, CheckCircle2, MessageSquare, Award, Clock
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { TopNav } from '../components/layout/Sidebar';
import { ScoreRing } from '../components/ui/ScoreRing';
import { RiskBadge, Tag, IconBadge } from '../components/ui/Badges';
import { StatCard } from '../components/ui/StatCard';
import { ChartCard, AICard } from '../components/ui/Cards';
import { GradientButton } from '../components/ui/GradientButton';
import {
  currentUser,
  wearableMetrics,
  recoveryTrend7,
  recoveryTrend30,
  recoveryTrend90,
  aiInsights,
  todayChallenge,
  streakCalendar
} from '../data/mockData';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [checkinStep, setCheckinStep] = useState<'none' | 'mood' | 'craving' | 'complete'>('none');
  const [moodValue, setMoodValue] = useState<number>(7);
  const [cravingValue, setCravingValue] = useState<number>(3);

  const activeTrendData = 
    timeRange === '7d' ? recoveryTrend7 :
    timeRange === '30d' ? recoveryTrend30 : recoveryTrend90;

  const handleStartCheckin = () => {
    setCheckinStep('mood');
  };

  const handleNextCheckin = () => {
    if (checkinStep === 'mood') {
      setCheckinStep('craving');
    } else if (checkinStep === 'craving') {
      setCheckinStep('complete');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Welcome Bar */}
      <TopNav
        title={`Welcome back, ${currentUser.name}`}
        subtitle={`Day ${currentUser.programDay} of your active recovery journey`}
      />

      {/* Header Overview Card */}
      <div className="card p-6 bg-gradient-section border-0 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-center md:text-left">
          <span className="text-xs font-semibold text-primary tracking-wider uppercase">Current Status</span>
          <h2 className="text-3xl font-extrabold text-gray-800" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            Your Recovery Program
          </h2>
          <p className="text-sm text-gray-600 max-w-md">
            {currentUser.program}. Biometric sync active. AI models predict high stability based on your sleep and heart rate trends.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
            <RiskBadge risk={currentUser.relapseRisk} />
            <Tag variant="success">Biometrics Stable</Tag>
            <Tag variant="primary">Daily Check-in Pending</Tag>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <ScoreRing score={currentUser.recoveryScore} size={110} strokeWidth={9} />
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">AI RELAPSE PREDICTION</span>
            <h4 className="font-bold text-gray-800">89% Stability Index</h4>
            <p className="text-xs text-gray-500 max-w-[200px]">
              Calculated using average sleep consistency and autonomic regulation (HRV).
            </p>
          </div>
        </div>
      </div>

      {/* Wearable Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard
          label="Heart Rate"
          value={wearableMetrics.heartRate.value}
          unit={wearableMetrics.heartRate.unit}
          icon={<Heart className="w-5 h-5 text-white" />}
          trend={wearableMetrics.heartRate.trend as any}
          sparkline={wearableMetrics.heartRate.sparkline}
        />
        <StatCard
          label="Heart Rate Variability"
          value={wearableMetrics.hrv.value}
          unit={wearableMetrics.hrv.unit}
          icon={<Activity className="w-5 h-5 text-white" />}
          trend={wearableMetrics.hrv.trend as any}
          sparkline={wearableMetrics.hrv.sparkline}
          gradient="linear-gradient(135deg, #8B7CF7, #5FA8FF)"
        />
        <StatCard
          label="Sleep Quality"
          value={wearableMetrics.sleepQuality.value}
          unit={wearableMetrics.sleepQuality.unit}
          icon={<Moon className="w-5 h-5 text-white" />}
          trend={wearableMetrics.sleepQuality.trend as any}
          sparkline={wearableMetrics.sleepQuality.sparkline}
          gradient="linear-gradient(135deg, #5FA8FF, #6D6BEA)"
        />
        <StatCard
          label="Activity Level"
          value={wearableMetrics.activityLevel.value}
          unit={wearableMetrics.activityLevel.unit}
          icon={<Footprints className="w-5 h-5 text-white" />}
          trend={wearableMetrics.activityLevel.trend as any}
          sparkline={wearableMetrics.activityLevel.sparkline}
        />
        <div className="card card-hover p-5 flex flex-col justify-between col-span-2 md:col-span-1">
          <div className="flex justify-between items-start">
            <IconBadge icon={<Brain className="w-5 h-5 text-white" />} size="sm" gradient="linear-gradient(135deg, #EF4444, #F59E0B)" />
            <Tag variant="warning">Moderate</Tag>
          </div>
          <div>
            <div className="text-xl font-bold text-gray-800">Stress Index</div>
            <p className="text-xs text-gray-500 mt-1">Slight afternoon elevation detected.</p>
          </div>
        </div>
      </div>

      {/* Main Section: Chart & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recovery Trend Chart */}
        <div className="lg:col-span-2 space-y-6">
          <ChartCard
            title="Recovery Trend Analysis"
            subtitle="Correlating biometric stability and mood factors"
            icon={<Activity className="w-5 h-5 text-white" />}
            actions={
              <div className="flex bg-gray-100 p-0.5 rounded-full text-xs font-semibold">
                {(['7d', '30d', '90d'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 rounded-full transition-all duration-150 ${
                      timeRange === range
                        ? 'bg-white shadow-sm text-primary font-bold'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {range.toUpperCase()}
                  </button>
                ))}
              </div>
            }
          >
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeTrendData}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6D6BEA" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6D6BEA" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5FA8FF" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#5FA8FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="day" stroke="#9CA3AF" fontSize={11} tickLine={false} />
                  <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '1rem',
                      border: '1px solid #E5E7EB',
                      boxShadow: '0 4px 12px rgba(100,100,200,0.08)'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#6D6BEA"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#scoreGrad)"
                    name="Recovery Score"
                  />
                  <Area
                    type="monotone"
                    dataKey="sleep"
                    stroke="#5FA8FF"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#sleepGrad)"
                    name="Sleep (%)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* Quick Actions Card Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/session/001')}
              className="card card-hover p-5 text-left border border-gray-100 flex flex-col justify-between gap-4 cursor-pointer outline-none"
            >
              <IconBadge icon={<Play className="w-5 h-5 text-white" />} size="sm" />
              <div>
                <h4 className="font-bold text-gray-800">Telemedicine Session</h4>
                <p className="text-xs text-gray-500 mt-1">Connect with Dr. Priya Sharma instantly.</p>
              </div>
            </button>

            <button
              onClick={handleStartCheckin}
              className="card card-hover p-5 text-left border border-gray-100 flex flex-col justify-between gap-4 cursor-pointer outline-none"
            >
              <IconBadge icon={<CheckCircle2 className="w-5 h-5 text-white" />} size="sm" gradient="linear-gradient(135deg, #22C55E, #16A34A)" />
              <div>
                <h4 className="font-bold text-gray-800">Daily Wellness Check-in</h4>
                <p className="text-xs text-gray-500 mt-1">Log mood, cravings, triggers.</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/coach')}
              className="card card-hover p-5 text-left border border-gray-100 flex flex-col justify-between gap-4 cursor-pointer outline-none"
            >
              <IconBadge icon={<MessageSquare className="w-5 h-5 text-white" />} size="sm" gradient="linear-gradient(135deg, #8B7CF7, #5FA8FF)" />
              <div>
                <h4 className="font-bold text-gray-800">AI Recovery Coach</h4>
                <p className="text-xs text-gray-500 mt-1">24/7 conversational support.</p>
              </div>
            </button>
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="space-y-6">
          {/* AI Insights Card */}
          <AICard title="AI Predictive Insights" icon={<Brain className="w-5 h-5 text-white" />}>
            <ul className="space-y-3">
              {aiInsights.map((insight, idx) => (
                <li key={idx} className="flex gap-2.5 items-start text-xs text-gray-600 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </AICard>

          {/* Next Session Card */}
          <div className="card p-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Next Therapy Session</span>
              <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Confirmed</span>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold font-serif"
                style={{ background: 'linear-gradient(135deg, #8B7CF7, #5FA8FF)' }}
              >
                {currentUser.therapist.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-800 text-sm">{currentUser.therapist.name}</h4>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {currentUser.therapist.sessionType}
                </p>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-xs">
              <span className="text-gray-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                Friday, 2:30 PM
              </span>
              <GradientButton size="sm" onClick={() => navigate('/session/001')}>Join Call</GradientButton>
            </div>
          </div>

          {/* Recovery Streak Card */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-3">
              <IconBadge icon={<Flame className="w-5 h-5 text-white" />} size="sm" gradient="linear-gradient(135deg, #F59E0B, #EF4444)" />
              <div>
                <h4 className="font-bold text-gray-800">{currentUser.streakDays} Day Recovery Streak</h4>
                <p className="text-xs text-gray-500">Every check-in forms a milestone</p>
              </div>
            </div>

            {/* Mini heatmap calendar */}
            <div className="grid grid-cols-7 gap-1.5 pt-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                <div key={idx} className="text-center text-[10px] text-gray-400 font-bold">
                  {day}
                </div>
              ))}
              {streakCalendar.map((item, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-md transition-all duration-300 ${
                    item.active
                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-sm'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                  title={`${item.date}: ${item.active ? 'Completed' : 'Missed'}`}
                />
              ))}
            </div>
          </div>

          {/* Today's Challenge */}
          <div className="card p-5 space-y-3">
            <div className="flex justify-between items-start">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">Today's Practice</span>
                <h4 className="font-bold text-gray-800">{todayChallenge.title}</h4>
              </div>
              <IconBadge icon={<Award className="w-5 h-5 text-white" />} size="sm" />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              {todayChallenge.description}
            </p>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-500">Progress</span>
                <span className="text-primary">{todayChallenge.progress}%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  style={{ width: `${todayChallenge.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wellness Check-in Modal Portal */}
      {checkinStep !== 'none' && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 relative animate-slide-up space-y-6">
            <button
              onClick={() => setCheckinStep('none')}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold"
            >
              ✕
            </button>

            {checkinStep === 'mood' && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-primary tracking-wider uppercase">Wellness Log</span>
                  <h3 className="text-xl font-bold text-gray-800">How is your overall emotional state?</h3>
                </div>
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Very low (1)</span>
                    <span>Highly resilient (10)</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={moodValue}
                    onChange={(e) => setMoodValue(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <div className="text-center font-bold text-gray-800 text-3xl">{moodValue}/10</div>
                </div>
                <GradientButton onClick={handleNextCheckin} className="w-full">
                  Continue
                </GradientButton>
              </div>
            )}

            {checkinStep === 'craving' && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-amber-600 tracking-wider uppercase font-semibold">Temptation / Craving level</span>
                  <h3 className="text-xl font-bold text-gray-800">Are you experiencing any physical cravings today?</h3>
                </div>
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Absolute calm (1)</span>
                    <span>Severe urge (10)</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={cravingValue}
                    onChange={(e) => setCravingValue(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-secondary"
                  />
                  <div className="text-center font-bold text-gray-800 text-3xl">{cravingValue}/10</div>
                </div>
                <GradientButton onClick={handleNextCheckin} className="w-full">
                  Submit Log
                </GradientButton>
              </div>
            )}

            {checkinStep === 'complete' && (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto text-green-500 font-bold text-2xl">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-800">Check-in Complete!</h3>
                <p className="text-sm text-gray-500">
                  Your daily log has been synchronized with the CogniSync AI models. This improves your stability predictions.
                </p>
                <GradientButton onClick={() => setCheckinStep('none')} className="w-full">
                  Back to Dashboard
                </GradientButton>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
