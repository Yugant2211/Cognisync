import { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Mic, MicOff, Video, VideoOff, ScreenShare, PhoneOff, Lock,
  Send, Brain, MessageSquare, Save
} from 'lucide-react';
import { TopNav } from '../components/layout/Sidebar';
import { Tag, IconBadge } from '../components/ui/Badges';
import { GradientButton } from '../components/ui/GradientButton';
import { sessionMessages, sessionSummary, patients } from '../data/mockData';

export default function TelemedicineSession() {
  const { id } = useParams();
  const currentPatient = patients.find(p => p.id === id) || patients[0];

  // Video call states
  const [micActive, setMicActive] = useState(true);
  const [cameraActive, setCameraActive] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [callEnded, setCallEnded] = useState(false);

  // Messaging sidebar states
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState(sessionMessages);
  const [newMessage, setNewMessage] = useState('');
  const messageEndRef = useRef<HTMLDivElement>(null);

  // AI clinical summarizer saves state
  const [savedToRecord, setSavedToRecord] = useState(false);

  // Auto-scroll chat to bottom
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sidebarOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'therapist',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, msg]);
    setNewMessage('');

    // Mock response after 2 seconds
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'patient',
          text: 'Thank you, Dr. Priya. That makes a lot of sense. I will try that today.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }, 2000);
  };

  const handleSaveToRecord = () => {
    setSavedToRecord(true);
    setTimeout(() => {
      setSavedToRecord(false);
      alert('CogniSync AI successfully transcribed and saved the medical record summary to EMR system securely.');
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <TopNav
        title={`Telemedicine Session • ${currentPatient.name}`}
        subtitle="End-to-End Encrypted HD Session Room"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Video call area */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video rounded-3xl bg-neutral-900 border border-neutral-800 shadow-xl overflow-hidden flex flex-col md:flex-row items-stretch gap-2 p-3">
            {callEnded ? (
              <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center text-center p-6 space-y-4 z-20">
                <div className="w-16 h-16 rounded-full bg-red-100/10 flex items-center justify-center text-red-500">
                  <PhoneOff className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white font-serif">Call Disconnected</h3>
                <p className="text-sm text-neutral-400 max-w-sm">
                  WebRTC session terminated. The clinician note summarizing dashboard options is available on the right.
                </p>
                <GradientButton
                  variant="outline"
                  onClick={() => {
                    setCallEnded(false);
                    setMessages(sessionMessages);
                  }}
                >
                  Reconnect Call
                </GradientButton>
              </div>
            ) : null}

            {/* Video Streams */}
            {/* Patient feed (Primary/Big relative) */}
            <div className="relative flex-1 bg-gradient-to-tr from-neutral-850 to-neutral-950 rounded-2xl overflow-hidden flex items-center justify-center">
              {/* Animated visualizer if camera off */}
              {cameraActive ? (
                <div className="absolute inset-0 bg-cover bg-center flex items-center justify-center bg-gray-800">
                  {/* Visual Simulation of Patient Camera */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-neutral-950 to-neutral-950 flex flex-col items-center justify-center">
                    {/* Pulsing ring indicator */}
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-28 h-28 rounded-full bg-primary/20 animate-ping" />
                      <div className="absolute w-20 h-20 rounded-full bg-primary/40 animate-pulse-slow" />
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold flex items-center justify-center text-lg font-serif">
                        {currentPatient.avatar}
                      </div>
                    </div>
                    <span className="text-xs text-indigo-200 mt-4 font-semibold font-sans tracking-wide">
                      {currentPatient.name} (Patient Live Feed)
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center mx-auto text-neutral-500 font-bold">
                    {currentPatient.avatar}
                  </div>
                  <p className="text-xs text-neutral-400">Jordan is streaming audio-only</p>
                </div>
              )}

              {/* Status Tags */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Tag variant="success" className="bg-green-500/20 text-green-300 backdrop-blur-md flex items-center gap-1 border-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Live
                </Tag>
                <Tag variant="blue" className="bg-neutral-800/80 text-white backdrop-blur-md flex items-center gap-1 border-0">
                  <Lock className="w-3 h-3 text-green-400" /> Encrypted
                </Tag>
              </div>
            </div>

            {/* Therapist/Clinician feed (Secondary/PIP or side-by-side) */}
            <div className="relative w-full md:w-48 bg-neutral-900 rounded-2xl overflow-hidden flex items-center justify-center border border-neutral-700 min-h-[140px] md:min-h-[auto]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-violet-950/20 via-neutral-950 to-neutral-950 flex flex-col items-center justify-center">
                {micActive ? (
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-16 h-16 rounded-full bg-secondary/10 animate-pulse" />
                    <div className="w-10 h-10 rounded-full bg-neutral-800 text-white font-bold text-xs flex items-center justify-center font-serif">
                      PS
                    </div>
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-red-950/30 text-red-500 flex items-center justify-center">
                    <MicOff className="w-4 h-4" />
                  </div>
                )}
                <span className="text-[10px] text-violet-200 mt-2 font-semibold">
                  Dr. Priya (You)
                </span>
              </div>
            </div>

            {/* Video Controls overlay Bar */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-neutral-900/90 backdrop-blur-md hover:bg-neutral-900 px-6 py-3 rounded-full border border-neutral-850 shadow-2xl transition-all">
              <button
                onClick={() => setMicActive(!micActive)}
                className={`p-2.5 rounded-full hover:scale-105 transition-all text-white ${
                  micActive ? 'bg-neutral-800 hover:bg-neutral-750' : 'bg-red-500 hover:bg-red-650'
                }`}
                title={micActive ? 'Mute' : 'Unmute'}
              >
                {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setCameraActive(!cameraActive)}
                className={`p-2.5 rounded-full hover:scale-105 transition-all text-white ${
                  cameraActive ? 'bg-neutral-800 hover:bg-neutral-750' : 'bg-red-500 hover:bg-red-650'
                }`}
                title={cameraActive ? 'Stop Camera' : 'Start Camera'}
              >
                {cameraActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setScreenSharing(!screenSharing)}
                className={`p-2.5 rounded-full hover:scale-105 transition-all text-white ${
                  screenSharing ? 'bg-indigo-500 hover:bg-indigo-650' : 'bg-neutral-800 hover:bg-neutral-750'
                }`}
                title="Share Screen"
              >
                <ScreenShare className="w-5 h-5" />
              </button>

              <div className="w-px h-6 bg-neutral-800 mx-1" />

              <button
                onClick={() => setCallEnded(true)}
                className="p-2.5 rounded-full bg-red-500 hover:bg-red-650 text-white hover:scale-105 transition-all"
                title="End Call"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Secure Messaging (Collapsible) */}
          <div className={`card shadow-md flex flex-col transition-all duration-300 ${sidebarOpen ? 'h-[320px]' : 'h-[52px]'}`}>
            {/* Header */}
            <div 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-50/50"
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary" />
                <h4 className="font-bold text-gray-800 text-sm">Secure Session Chat</h4>
              </div>
              <div className="flex items-center gap-2">
                <Tag variant="success">HIPAA Compliant</Tag>
                <span className="text-gray-400 text-xs font-bold">{sidebarOpen ? '▼' : '▲'}</span>
              </div>
            </div>

            {sidebarOpen && (
              <>
                {/* Messages Body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
                  {messages.map((msg) => {
                    const isSentByMe = msg.sender === 'therapist';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col max-w-[75%] ${
                          isSentByMe ? 'ml-auto items-end' : 'mr-auto items-start'
                        }`}
                      >
                        <div
                          className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                            isSentByMe
                              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-sm'
                              : 'bg-white border border-gray-100 text-gray-700'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
                      </div>
                    );
                  })}
                  <div ref={messageEndRef} />
                </div>

                {/* Input Bar */}
                <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-100 flex gap-2">
                  <input
                    type="text"
                    placeholder="Type message securely..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-full text-xs focus:outline-none focus:border-primary bg-white text-gray-700"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-full bg-primary hover:bg-secondary text-white shadow-sm transition-all focus:outline-none cursor-pointer flex-shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Right side: AI Clinical Scribing Panel */}
        <div className="space-y-6">
          <div className="card p-5 space-y-5 border-t-4 border-t-primary">
            {/* Panel Title */}
            <div className="flex items-center gap-3">
              <IconBadge icon={<Brain className="w-5 h-5 text-white" />} size="sm" />
              <div>
                <h3 className="font-extrabold text-gray-800">AI Clinical Summary</h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-0.5">Real-time Clinical Scribing</p>
              </div>
            </div>

            {/* Key discussion points */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Key Discussion Points</h4>
              <ul className="space-y-2">
                {sessionSummary.keyPoints.map((pt, i) => (
                  <li key={i} className="flex gap-2 items-start text-xs text-gray-600 leading-relaxed bg-gray-50 p-2 rounded-xl">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Flagged Concerns */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">AI Flagged Concerns</h4>
              <div className="flex flex-wrap gap-1.5">
                {sessionSummary.flags.map((flag, idx) => (
                  <Tag key={idx} variant="danger">
                    ⚠️ {flag}
                  </Tag>
                ))}
              </div>
            </div>

            {/* Med Adherence */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Medication Adherence</h4>
              <div className="p-3 bg-green-50 border border-green-100 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <h5 className="font-bold text-gray-800">{sessionSummary.medications[0].name}</h5>
                  <p className="text-[10px] text-gray-500 mt-0.5">Last dose: {sessionSummary.medications[0].lastDose}</p>
                </div>
                <Tag variant="success">✓ {sessionSummary.medications[0].adherence} Adherent</Tag>
              </div>
            </div>

            {/* Recommended follow-ups */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Recommended Follow-ups</h4>
              <div className="space-y-1.5">
                {sessionSummary.followUps.map((fu, i) => (
                  <div key={i} className="flex items-center justify-between text-xs bg-gray-50 p-2 rounded-xl text-gray-700">
                    <span>{fu}</span>
                    <button className="text-[10px] font-bold text-primary hover:underline hover:scale-105 transition-all">
                      Assign Task
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Button Save */}
            <GradientButton
              onClick={handleSaveToRecord}
              disabled={savedToRecord}
              className="w-full mt-4 flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              {savedToRecord ? 'Saving Summary...' : 'Save to EHR Record'}
            </GradientButton>
          </div>
        </div>
      </div>
    </div>
  );
}
