import { useState } from 'react';
import {
  Brain, Award, Moon, Phone
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip
} from 'recharts';
import { TopNav } from '../components/layout/Sidebar';
import { ScoreRing } from '../components/ui/ScoreRing';
import { Tag, IconBadge } from '../components/ui/Badges';
import { GradientButton } from '../components/ui/GradientButton';
import {
  currentUser,
  microInterventions,
  sleepData,
  achievements,
  relapsePlan
} from '../data/mockData';

export default function AICoach() {
  const [challengeProgress, setChallengeProgress] = useState(60);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [activePlanTab, setActivePlanTab] = useState<'triggers' | 'coping' | 'contacts'>('triggers');

  // Trigger Carousel State
  const [carouselIndex, setCarouselIndex] = useState(0);

  const handleCompleteChallenge = () => {
    if (!challengeCompleted) {
      setChallengeProgress(100);
      setChallengeCompleted(true);
    } else {
      setChallengeProgress(60);
      setChallengeCompleted(false);
    }
  };

  const nextCarousel = () => {
    setCarouselIndex((prev) => (prev + 1) % microInterventions.length);
  };

  const prevCarousel = () => {
    setCarouselIndex((prev) => (prev - 1 + microInterventions.length) % microInterventions.length);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner Navigation */}
      <TopNav
        title="CogniSync AI Coach"
        subtitle="24/7 Cognitive Tuning & Biosensor Analysis"
      />

      {/* Hero Welcome Session */}
      <div
        className="rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' }}
      >
        {/* Abstract background overlays */}
        <div className="absolute right-0 bottom-0 top-0 w-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-4 max-w-lg text-center md:text-left z-10">
          <span className="bg-white/20 text-white font-bold text-xs tracking-wider uppercase px-3 py-1 rounded-full flex-shrink-0 backdrop-blur-md inline-block">
            Virtual Biofeedback
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-serif">
            Empower Your Inner Resilience.
          </h2>
          <p className="text-sm text-indigo-100 leading-relaxed font-sans font-light">
            Welcome to your neural recovery workspace, Alex. Your wearables report high resilience today.
            Let's keep your recovery sequence active with micro-sessions.
          </p>
          <div className="flex flex-wrap gap-2 pt-1.5 justify-center md:justify-start">
            <span className="bg-white/10 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Stress: Stable
            </span>
            <span className="bg-white/10 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              HRV: 42ms
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-white/10 shadow-lg text-gray-800 flex flex-col items-center flex-shrink-0 z-10 self-center">
          <ScoreRing score={currentUser.recoveryScore} size={110} strokeWidth={9} />
          <div className="text-center mt-3">
            <h4 className="font-extrabold text-sm text-gray-800">Autonomic Index</h4>
            <p className="text-[10px] text-gray-400">Peak resilience target</p>
          </div>
        </div>
      </div>

      {/* Grid: Micro-Interventions & Adaptive Daily Challenge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Micro-Interventions Carousel (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  Personalized Micro-Interventions
                </h3>
                <p className="text-xs text-gray-500">Based on your stress index and current wearable dynamics</p>
              </div>

              {/* Navigation Indicators */}
              <div className="flex gap-1.5">
                <button
                  onClick={prevCarousel}
                  className="p-1 px-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 text-xs font-bold transition-all"
                  aria-label="Previous challenge"
                >
                  ◀
                </button>
                <button
                  onClick={nextCarousel}
                  className="p-1 px-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 text-xs font-bold transition-all"
                  aria-label="Next challenge"
                >
                  ▶
                </button>
              </div>
            </div>

            {/* Horizontal Interactive Carousel Items */}
            <div className="relative overflow-hidden min-h-[140px] flex items-center">
              <div
                className="flex transition-transform duration-500 gap-4"
                style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
              >
                {microInterventions.map((item, idx) => (
                  <div
                    key={idx}
                    className="w-full flex-shrink-0 scale-95 opacity-90 transition-all duration-300 p-4 border border-gray-100 hover:scale-100 hover:opacity-100 bg-white rounded-2xl flex flex-col sm:flex-row items-center gap-4 shadow-sm"
                    style={{ minWidth: 'calc(100% - 10px)' }}
                  >
                    <IconBadge
                      icon={<Brain className="w-6 h-6 text-white" />}
                      size="lg"
                      gradient="linear-gradient(135deg, #8B7CF7, #5FA8FF)"
                    />
                    <div className="flex-1 space-y-1.5 text-center sm:text-left">
                      <div className="flex justify-between items-center flex-wrap gap-1">
                        <h4 className="font-bold text-gray-800 text-base">{item.title}</h4>
                        <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {item.duration} • {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
                        {item.description}
                      </p>
                      <button className="text-xs font-bold text-primary hover:underline hover:scale-105 transition-all text-left block w-full mt-1">
                        Begin Session ↗
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-center gap-1.5 pt-2">
              {microInterventions.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === carouselIndex ? 'w-6 bg-primary' : 'w-2 bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Relapse Prevention Plan Generator (Tabbed/Accordion) */}
          <div className="card p-6 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800 font-serif">Relapse Prevention Plan</h3>
              <p className="text-xs text-gray-500">Trigger protocols synced with clinical care profile</p>
            </div>

            {/* Tab header buttons */}
            <div className="flex border-b border-gray-100 text-xs font-semibold">
              {(['triggers', 'coping', 'contacts'] as const).map((tab) => (
                <button
                  key={tab}
                  className={`flex-1 pb-2 border-b-2 text-center transition-all ${
                    activePlanTab === tab
                      ? 'border-primary text-primary font-bold'
                      : 'border-transparent text-gray-400 hover:text-gray-600'
                  }`}
                  onClick={() => setActivePlanTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[220px] transition-all duration-300">
              {activePlanTab === 'triggers' && (
                <div className="space-y-3 pt-2">
                  <p className="text-xs text-gray-500">Your AI profile predicts following active stressors triggers:</p>
                  <div className="space-y-2">
                    {relapsePlan.triggers.map((trig, idx) => (
                      <div key={idx} className="flex justify-between items-center p-2.5 bg-gray-50 rounded-xl">
                        <span className="text-xs font-semibold text-gray-700">{trig.label}</span>
                        <Tag variant={trig.severity === 'high' ? 'danger' : trig.severity === 'medium' ? 'warning' : 'success'}>
                          {trig.severity} risk
                        </Tag>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activePlanTab === 'coping' && (
                <div className="space-y-3 pt-2">
                  <p className="text-xs text-gray-500">Validated procedures to redirect active cravings:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {relapsePlan.copingStrategies.map((cop, idx) => (
                      <div key={idx} className="p-3 border border-gray-100 rounded-xl space-y-1">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{cop.type}</span>
                        <h4 className="text-xs font-bold text-gray-800 leading-normal">{cop.strategy}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activePlanTab === 'contacts' && (
                <div className="space-y-3 pt-2">
                  <p className="text-xs text-gray-500">Emergency support points available 24/7:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {relapsePlan.emergencyContacts.map((contact, idx) => (
                      <div key={idx} className="card p-3 flex flex-col justify-between gap-3 text-center border-gray-200">
                        <div>
                          <h4 className="font-extrabold text-xs text-gray-800 truncate">{contact.name}</h4>
                          <p className="text-[10px] text-gray-400 truncate mt-0.5">{contact.role}</p>
                          <span className="text-[9px] text-green-700 font-semibold block mt-1">{contact.available}</span>
                        </div>
                        <GradientButton size="sm" className="w-full text-[10px] py-1">
                          <Phone className="w-3 h-3 inline mr-1" /> Call
                        </GradientButton>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Sleep Optimization & Achievements */}
        <div className="space-y-6">
          {/* Daily Challenge Card */}
          <div className="card p-5 space-y-4 border-t-4 border-t-secondary">
            <div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-0.5">Adaptive Daily Challenge</span>
              <h3 className="font-bold text-gray-800 text-base">Box Breathing Meditations</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                4 seconds inhale, 4 seconds hold, 4 seconds exhale, 4 seconds hold. Prevents mid-day craving triggers.
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-400">Current progress</span>
                <span className="text-secondary">{challengeProgress}%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full class-transition"
                  style={{ width: `${challengeProgress}%` }}
                />
              </div>
            </div>

            <GradientButton onClick={handleCompleteChallenge} className="w-full">
              {challengeCompleted ? 'Challenge Completed!' : 'Unlock 50 XP Points'}
            </GradientButton>
          </div>

          {/* Sleep Optimization Coach */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-3">
              <IconBadge icon={<Moon className="w-5 h-5 text-white" />} size="sm" gradient="linear-gradient(135deg, #5FA8FF, #6D6BEA)" />
              <div>
                <h3 className="font-bold text-gray-800 text-sm">Sleep Architect</h3>
                <p className="text-xs text-gray-500">Sleep stages analytics (hours)</p>
              </div>
            </div>

            {/* Barchart Recharts for sleep stages */}
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sleepData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                  <XAxis dataKey="night" fontSize={9} tickLine={false} />
                  <YAxis fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '0.5rem',
                      border: '1px solid #E5E7EB',
                      fontSize: '10px'
                    }}
                  />
                  <Bar dataKey="deep" name="Deep" fill="#6D6BEA" stackId="a" />
                  <Bar dataKey="rem" name="REM" fill="#8B7CF7" stackId="a" />
                  <Bar dataKey="light" name="Light" fill="#5FA8FF" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Checklists for sleep */}
            <div className="space-y-2 pt-1">
              <div className="flex items-start gap-2.5 text-xs text-gray-600">
                <span className="text-green-500 text-sm">✓</span>
                <span>Keep bedroom temperature at 68°F.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-gray-600">
                <span className="text-green-500 text-sm">✓</span>
                <span>Zero screen exposure 45 mins before bedtime.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-gray-600 font-bold">
                <span className="text-indigo-400 text-sm">⏰</span>
                <span className="text-[11px] text-gray-500 font-normal">
                  Sleep patterns predict +5 Recovery points tomorrow.
                </span>
              </div>
            </div>
          </div>

          {/* Recovery Streaks & Achievements */}
          <div className="card p-5 space-y-4">
            <h3 className="font-bold text-gray-800 text-sm flex items-center justify-between">
              <span>Achievements Milestones</span>
              <Award className="w-4 h-4 text-primary" />
            </h3>

            <div className="grid grid-cols-4 gap-3 pt-1">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center text-center cursor-pointer transition-all duration-300 hover:scale-105 ${
                    item.unlocked ? 'opacity-100' : 'opacity-40'
                  }`}
                  title={`${item.title}: ${item.description}`}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm"
                    style={
                      item.unlocked
                        ? { background: 'linear-gradient(135deg, #6D6BEA, #8B7CF7)' }
                        : { border: '2px dashed #D1D5DB', background: 'transparent', color: '#9CA3AF' }
                    }
                  >
                    {item.unlocked ? '✓' : '?'}
                  </div>
                  <span className="text-[9px] text-gray-500 mt-1 truncate max-w-full font-sans block">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
