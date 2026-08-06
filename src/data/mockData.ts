// Mock Data for CogniSync

export const currentUser = {
  id: 'p001',
  name: 'Alex Rivera',
  age: 34,
  avatar: 'AR',
  program: 'Alcohol Recovery – 12-Step Integration',
  therapist: {
    name: 'Dr. Priya Sharma',
    avatar: 'PS',
    specialty: 'Addiction Psychiatry',
    nextSession: '2026-08-07T14:30:00',
    sessionType: 'Individual CBT',
  },
  recoveryScore: 78,
  relapseRisk: 'medium' as 'low' | 'medium' | 'high',
  streakDays: 47,
  programDay: 120,
};

export const wearableMetrics = {
  heartRate: { value: 71, unit: 'bpm', trend: 'stable', sparkline: [68,70,73,71,69,72,71] },
  hrv: { value: 42, unit: 'ms', trend: 'improving', sparkline: [36,38,39,41,40,42,42] },
  sleepQuality: { value: 74, unit: '%', trend: 'improving', sparkline: [65,68,70,67,72,74,74] },
  activityLevel: { value: 6200, unit: 'steps', trend: 'stable', sparkline: [5800,6100,5900,6300,6000,6200,6200] },
  stressLevel: { value: 'Moderate', unit: '', trend: 'improving', sparkline: [80,75,70,72,68,65,63] },
};

export const recoveryTrend7 = [
  { day: 'Mon', score: 68, mood: 6, sleep: 65, hrv: 38 },
  { day: 'Tue', score: 71, mood: 7, sleep: 70, hrv: 40 },
  { day: 'Wed', score: 69, mood: 6, sleep: 68, hrv: 39 },
  { day: 'Thu', score: 73, mood: 7, sleep: 72, hrv: 41 },
  { day: 'Fri', score: 75, mood: 8, sleep: 74, hrv: 42 },
  { day: 'Sat', score: 74, mood: 7, sleep: 71, hrv: 41 },
  { day: 'Sun', score: 78, mood: 8, sleep: 74, hrv: 42 },
];

export const recoveryTrend30 = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  score: Math.round(55 + (i * 0.7) + (Math.random() * 8 - 4)),
  mood: Math.round(5 + (i * 0.1) + (Math.random() * 2 - 1)),
  sleep: Math.round(58 + (i * 0.5) + (Math.random() * 6 - 3)),
  hrv: Math.round(32 + (i * 0.3) + (Math.random() * 4 - 2)),
}));

export const recoveryTrend90 = Array.from({ length: 90 }, (_, i) => ({
  day: `Day ${i + 1}`,
  score: Math.round(40 + (i * 0.4) + (Math.random() * 10 - 5)),
  mood: Math.round(4 + (i * 0.05) + (Math.random() * 2 - 1)),
  sleep: Math.round(50 + (i * 0.27) + (Math.random() * 8 - 4)),
  hrv: Math.round(25 + (i * 0.19) + (Math.random() * 4 - 2)),
}));

export const aiInsights = [
  'Your HRV has improved 14% this week — a strong indicator of autonomic nervous system recovery.',
  'Sleep consistency (7+ hrs for 5 nights) is positively correlating with your mood scores.',
  'Step count plateaued mid-week; adding a 15-min walk after dinner may boost your score by +4 pts.',
];

export const todayChallenge = {
  title: 'Mindful Morning Routine',
  description: 'Start your day with 5 minutes of box breathing, then journal 3 things you\'re grateful for.',
  progress: 60,
  category: 'Mindfulness',
  points: 50,
};

export const streakCalendar = (() => {
  const today = new Date('2026-08-06');
  return Array.from({ length: 28 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (27 - i));
    return { date: d.toISOString().split('T')[0], active: i < 25 || i > 26 };
  });
})();

// Therapist data
export const therapistUser = {
  name: 'Dr. Priya Sharma',
  avatar: 'PS',
  specialty: 'Addiction Psychiatry',
  patientCount: 24,
};

export const patients = [
  { id: 'p001', name: 'Alex Rivera', avatar: 'AR', age: 34, score: 78, risk: 'medium' as const, lastCheckin: '2h ago', program: 'Alcohol Recovery', trend: [68,71,69,73,75,74,78], wearableSync: true },
  { id: 'p002', name: 'Jordan Lee', avatar: 'JL', age: 28, score: 52, risk: 'high' as const, lastCheckin: '1d ago', program: 'Opioid Recovery', trend: [60,58,55,52,54,51,52], wearableSync: true },
  { id: 'p003', name: 'Sam Chen', avatar: 'SC', age: 41, score: 88, risk: 'low' as const, lastCheckin: '3h ago', program: 'Anxiety + Substance', trend: [80,83,85,86,87,88,88], wearableSync: false },
  { id: 'p004', name: 'Maya Patel', avatar: 'MP', age: 26, score: 63, risk: 'medium' as const, lastCheckin: '5h ago', program: 'Stimulant Recovery', trend: [55,58,60,62,61,63,63], wearableSync: true },
  { id: 'p005', name: 'Chris Thomas', avatar: 'CT', age: 45, score: 41, risk: 'high' as const, lastCheckin: '2d ago', program: 'Dual Diagnosis', trend: [50,48,45,44,42,40,41], wearableSync: true },
];

export const highRiskAlerts = [
  { patient: patients[1], alert: 'HRV dropped 22% in 48h + 3 missed check-ins. Relapse probability: 78%', time: '2h ago' },
  { patient: patients[4], alert: 'Stress biomarkers spiking + sleep < 4h for 2 nights. Emergency protocol recommended.', time: '6h ago' },
];

export const upcomingAppointments = [
  { patient: patients[0], time: '2:30 PM', date: 'Today', type: 'Individual CBT', duration: '50 min' },
  { patient: patients[2], time: '4:00 PM', date: 'Today', type: 'Group Support', duration: '60 min' },
  { patient: patients[3], time: '10:00 AM', date: 'Tomorrow', type: 'Family Session', duration: '90 min' },
  { patient: patients[1], time: '2:00 PM', date: 'Tomorrow', type: 'Crisis Support', duration: '30 min' },
];

export const aiSessionSummaries = [
  {
    id: 's001',
    patient: patients[0],
    date: '2026-08-04',
    keyPoints: ['Patient reported reduced cravings this week', 'Discussed workplace stress triggers', 'Introduced HALT technique'],
    flags: [],
    followUps: ['Schedule family therapy session', 'Review medication dosage with prescriber'],
    sentiment: 'positive',
  },
  {
    id: 's002',
    patient: patients[1],
    date: '2026-08-03',
    keyPoints: ['High anxiety reported', 'Discussed recent social isolation', 'Relapse ideation mentioned'],
    flags: ['Relapse ideation', 'Social withdrawal'],
    followUps: ['Immediate peer support contact', 'Daily check-in for next 7 days', 'Emergency contact notification'],
    sentiment: 'critical',
  },
];

export const peerMatches = [
  { name: 'Ryan B.', avatar: 'RB', compatibility: 94, program: 'Alcohol Recovery', sobrietyDays: 180 },
  { name: 'Lisa M.', avatar: 'LM', compatibility: 87, program: 'Alcohol Recovery', sobrietyDays: 95 },
  { name: 'Danny K.', avatar: 'DK', compatibility: 81, program: 'Dual Recovery', sobrietyDays: 210 },
];

// Session data
export const sessionMessages = [
  { id: 1, sender: 'therapist', text: 'Good to see you today, Alex. How are you feeling this week?', time: '2:31 PM' },
  { id: 2, sender: 'patient', text: 'Honestly, better than last week. I had a tough moment on Wednesday but I used the breathing technique and got through it.', time: '2:32 PM' },
  { id: 3, sender: 'therapist', text: 'That\'s a huge win! Using coping strategies in the moment is exactly what we\'ve been working toward. Can you tell me more about what triggered that moment?', time: '2:33 PM' },
  { id: 4, sender: 'patient', text: 'My manager at work put me on a tight deadline. The stress just hit differently. But I remembered HALT and realized I was hungry and tired.', time: '2:34 PM' },
  { id: 5, sender: 'therapist', text: 'Excellent self-awareness. That\'s real progress. Let\'s explore some strategies for workplace stress specifically.', time: '2:36 PM' },
];

export const sessionSummary = {
  keyPoints: [
    'Successfully used box breathing during workplace stress trigger',
    'HALT technique applied — identified hunger & fatigue as contributing factors',
    'Improved self-awareness around stress identification',
    'Discussed workplace stress as recurring trigger pattern',
  ],
  flags: ['Workplace deadline stress (new trigger identified)', 'Mid-week intensity spike in biometrics'],
  medications: [{ name: 'Naltrexone 50mg', adherence: '100%', lastDose: 'Today, 8:00 AM' }],
  followUps: ['Workplace stress management plan', 'Review biometric data next session', 'Consider EMDR for workplace anxiety'],
  patientMood: 7,
  sessionScore: 82,
};

// Coach data
export const microInterventions = [
  { title: 'Box Breathing', description: '4-4-4-4 breathing to lower cortisol now', icon: 'Wind', duration: '4 min', category: 'Stress' },
  { title: 'Body Scan', description: 'Progressive muscle relaxation for tension', icon: 'Scan', duration: '8 min', category: 'Relaxation' },
  { title: 'Gratitude Journal', description: 'Write 3 good things from today', icon: 'BookOpen', duration: '5 min', category: 'Mindset' },
  { title: 'Walk Break', description: '10-min walk to reset dopamine pathways', icon: 'Footprints', duration: '10 min', category: 'Movement' },
  { title: 'Cold Splash', description: 'Splash cold water to activate vagal tone', icon: 'Droplets', duration: '1 min', category: 'Reset' },
];

export const sleepData = [
  { night: 'Mon', deep: 1.8, light: 2.9, rem: 1.2 },
  { night: 'Tue', deep: 2.1, light: 3.2, rem: 1.5 },
  { night: 'Wed', deep: 1.5, light: 2.7, rem: 1.0 },
  { night: 'Thu', deep: 2.3, light: 3.5, rem: 1.8 },
  { night: 'Fri', deep: 2.0, light: 3.1, rem: 1.4 },
  { night: 'Sat', deep: 2.5, light: 3.8, rem: 2.0 },
  { night: 'Sun', deep: 2.2, light: 3.3, rem: 1.7 },
];

export const achievements = [
  { title: '7-Day Streak', icon: 'Flame', unlocked: true, description: 'Completed 7 consecutive check-ins' },
  { title: '30 Days Sober', icon: 'Award', unlocked: true, description: '30 days alcohol-free' },
  { title: 'Mindfulness Master', icon: 'Brain', unlocked: true, description: 'Completed 20 mindfulness sessions' },
  { title: 'Sleep Champion', icon: 'Moon', unlocked: true, description: '7+ hours sleep for 5 nights' },
  { title: '50-Day Streak', icon: 'Star', unlocked: false, description: '50 consecutive check-in days' },
  { title: 'Social Butterfly', icon: 'Users', unlocked: false, description: 'Join 5 peer support sessions' },
  { title: '90 Days Strong', icon: 'Shield', unlocked: false, description: '90-day sobriety milestone' },
  { title: 'Wellness Pro', icon: 'Heart', unlocked: false, description: 'Achieve score 90+ for 7 days' },
];

export const relapsePlan = {
  triggers: [
    { label: 'Workplace stress', severity: 'high' },
    { label: 'Social isolation', severity: 'medium' },
    { label: 'Fatigue & poor sleep', severity: 'high' },
    { label: 'Relationship conflict', severity: 'medium' },
    { label: 'Financial pressure', severity: 'low' },
  ],
  copingStrategies: [
    { strategy: 'Call sponsor immediately', type: 'social' },
    { strategy: 'HALT check + box breathing', type: 'mindfulness' },
    { strategy: '15-minute walk outside', type: 'physical' },
    { strategy: 'Open journal app and write', type: 'cognitive' },
    { strategy: 'Attend AA/NA meeting (virtual ok)', type: 'community' },
  ],
  emergencyContacts: [
    { name: 'Dr. Priya Sharma', role: 'Therapist', phone: '+1 (555) 234-5678', available: '24/7 Crisis Line' },
    { name: 'Marcus Rivera', role: 'Sponsor', phone: '+1 (555) 987-6543', available: 'Call anytime' },
    { name: 'SAMHSA Helpline', role: 'National Hotline', phone: '1-800-662-4357', available: '24/7 Free' },
  ],
};
