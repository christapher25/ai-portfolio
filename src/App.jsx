import React, { useState, useEffect, useRef } from 'react';
import { Brain, ExternalLink, ChevronRight, Sun, Moon, Github, Linkedin, Mail, Cpu, Network, Code, Coffee, Layers, GitBranch, Download, Instagram, Award, Shield, Zap, Database, MessageSquare, Users, Sliders, Play, Activity, ScanFace, Sparkles, FileJson, Terminal, Loader2 } from 'lucide-react';

// --- DATA & CONSTANTS ---
const PORTFOLIO_DATA = {
  name: "Christapher Thomas Rajesh",
  role: "B.Tech CSE (AI & ML) Student",
  bio: "Currently navigating Semester 6. I train models that are smarter than me while overfitting on coffee and underfitting on sleep. Exploring the depths of Deep Learning, one epoch at a time.",
  resumeUrl: "https://drive.google.com/file/d/1vHTt6KAIQBbNG0Hds0PMkTYlSTgyYIDI/view?usp=drive_link",
  socials: {
    github: "https://github.com/christapher25",
    linkedin: "https://www.linkedin.com/in/christapher-thomas-rajesh-71179b2a1/",
    email: "chris.tomraj@gmail.com",
    instagram: "https://www.instagram.com/christapher50/"
  },
  stats: [
    { label: "Certifications", value: "9 Earned" },
    { label: "Tech Stack", value: "10+ Tools" },
    { label: "Projects", value: "1 Major Build" },
    { label: "Current Level", value: "Semester 6" }
  ],
  skills: [
    "Python",
    "C/C++",
    "Java",
    "OpenCV",
    "FastAPI",
    "Flutter",
    "Google Cloud",
    "Generative AI",
    "SQL",
    "Linux"
  ],
  projects: [
    {
      title: "Real-Time Face Detection",
      desc: "High-performance face detection system utilizing computer vision techniques for real-time tracking.",
      tech: "Python, OpenCV, NumPy",
      accuracy: "96.5%",
      collaborators: "Amit AjitKumar, Sangeeth, Aaron"
    }
  ],
  wipProjects: [
    {
      title: "Advanced NLP Model",
      desc: "Developing a natural language processing model for advanced text analysis and sentiment understanding.",
      tech: "Python, NLTK, Transformers",
      accuracy: "Training...",
      status: "In Progress"
    },
    {
      title: "Recommendation Algorithm",
      desc: "Building a collaborative filtering engine to provide personalized content suggestions based on user behavior.",
      tech: "Python, Scikit-learn, Pandas",
      accuracy: "Optimizing...",
      status: "In Progress"
    }
  ],
  certifications: [
    {
      title: "Google Cybersecurity",
      issuer: "Google Career Certificates",
      date: "Nov 2025",
      type: "Professional Certificate",
      icon: Shield
    },
    {
      title: "Google AI Essentials",
      issuer: "Coursera",
      date: "Jul 2025",
      type: "Specialization",
      icon: Brain
    },
    {
      title: "Generative AI Level 3",
      issuer: "Google Cloud Skills Boost",
      date: "Oct 2025",
      type: "Badge",
      icon: Award
    },
    {
      title: "Prompt Design in Vertex AI",
      issuer: "Google Cloud",
      date: "Oct 2025",
      type: "Skill Badge",
      icon: MessageSquare
    },
    {
      title: "Gen AI Apps with Gemini",
      issuer: "Google Cloud",
      date: "Oct 2025",
      type: "Skill Badge",
      icon: Code
    },
    {
      title: "Intro to FastAPI Framework",
      issuer: "Duke University",
      date: "Aug 2025",
      type: "Course",
      icon: Zap
    },
    {
      title: "Crash Course on Python",
      issuer: "Google",
      date: "Jul 2025",
      type: "Course",
      icon: Code
    },
    {
      title: "Flutter Development",
      issuer: "Google Cloud",
      date: "Aug 2025",
      type: "Course",
      icon: Layers
    },
    {
      title: "Google Cloud Storage",
      issuer: "Google Cloud",
      date: "Oct 2025",
      type: "Skill Badge",
      icon: Database
    }
  ]
};

const TIMELINE_DATA = [
  {
    sem: "Semester 2",
    title: "System Initialization",
    desc: "Laid the groundwork of computing logic. Mastered C Programming and memory management.",
    tags: "C Programming",
    icon: Code
  },
  {
    sem: "Semester 3",
    title: "Object Oriented & Structured",
    desc: "Moved to high-level architecture. Learned Java and the fundamentals of Data Structures.",
    tags: "Java, Basic DSA",
    icon: Coffee
  },
  {
    sem: "Semester 4",
    title: "Algorithmic Optimization",
    desc: "Deepened problem-solving skills with advanced Data Structures and algorithm analysis.",
    tags: "Advanced DSA",
    icon: Layers
  },
  {
    sem: "Semester 5",
    title: "The AI Pivot",
    desc: "Transitioned to core AI subjects. Mastered Python and Introduction to Machine Learning.",
    tags: "Python, Intro to AI/ML",
    icon: Brain
  },
  {
    sem: "Semester 6",
    title: "Deep Learning Era",
    desc: "Current Epoch. Focusing on Neural Networks, Deep Learning, and building real-world models.",
    tags: "Deep Learning, Projects",
    icon: Network
  }
];

// --- COMPONENTS ---

const ThemeToggle = ({ isDark, toggle }) => (
  <button
    onClick={toggle}
    className={`fixed top-6 right-6 z-50 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-lg ${isDark
      ? 'bg-white/10 text-yellow-300 hover:bg-white/20 border border-white/10 shadow-purple-500/20'
      : 'bg-white/80 text-slate-700 hover:bg-white border border-slate-200 shadow-slate-200'
      }`}
    aria-label="Toggle Theme"
  >
    {isDark ? <Sun size={24} /> : <Moon size={24} />}
  </button>
);

const SocialLink = ({ icon: Icon, href, isDark }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full transition-all duration-300 border ${isDark
      ? 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-purple-500/50'
      : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:border-purple-500/50 hover:shadow-md'
      }`}
  >
    <Icon size={20} />
  </a>
);

const TimelineItem = ({ item, isDark, index }) => (
  <div className={`relative pl-8 md:pl-12 py-6 group ${index !== TIMELINE_DATA.length - 1 ? 'border-l-2' : ''} ${isDark ? 'border-purple-500/20' : 'border-purple-200'}`}>
    {/* Dot on the line */}
    <div className={`absolute -left-[9px] top-8 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${isDark ? 'bg-[#0a0a0f] border-purple-500 group-hover:bg-purple-500' : 'bg-white border-purple-500 group-hover:bg-purple-500'
      }`}></div>

    <div className={`p-5 md:p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 ${isDark
      ? 'bg-white/5 border border-white/5 hover:border-purple-500/30 hover:bg-white/10'
      : 'bg-white border border-slate-200 hover:border-purple-200 hover:shadow-lg'
      }`}>
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
        <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
          {item.sem}
        </span>
        <div className={`hidden md:block h-px flex-1 ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}></div>
        <item.icon size={16} className={isDark ? 'text-gray-500' : 'text-slate-400'} />
      </div>

      <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {item.title}
      </h3>

      <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
        {item.desc}
      </p>

      <span className={`inline-block text-xs px-2 py-1 rounded border ${isDark
        ? 'border-purple-500/30 bg-purple-500/10 text-purple-300'
        : 'border-purple-200 bg-purple-50 text-purple-700'
        }`}>
        {item.tags}
      </span>
    </div>
  </div>
);

const CertificationCard = ({ cert, isDark }) => (
  <div className={`group p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 ${isDark
    ? 'bg-white/5 border border-white/5 hover:bg-white/10 hover:border-purple-500/30'
    : 'bg-white border border-slate-200 hover:border-purple-200 hover:shadow-lg'
    }`}>
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
        <cert.icon size={24} />
      </div>
      <span className={`text-xs font-mono px-2 py-1 rounded ${isDark ? 'bg-white/5 text-gray-400' : 'bg-slate-100 text-slate-500'}`}>
        {cert.date}
      </span>
    </div>

    <h3 className={`text-lg font-bold mb-1 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
      {cert.title}
    </h3>

    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
      {cert.issuer}
    </p>

    <div className={`mt-4 h-1 w-12 rounded-full ${isDark ? 'bg-purple-500/50' : 'bg-purple-300'}`}></div>
  </div>
);

const ProjectCard = ({ project, isDark, isWip }) => (
  <div className={`group relative p-[1px] rounded-3xl transition-all duration-300 hover:-translate-y-1 ${isDark
    ? 'bg-gradient-to-b from-white/10 to-transparent hover:from-purple-500/50 hover:to-purple-500/10'
    : 'bg-gradient-to-b from-slate-200 to-transparent hover:from-purple-500/50 hover:to-purple-500/10'
    }`}>
    <div className={`h-full rounded-3xl p-6 md:p-8 relative overflow-hidden transition-colors duration-300 ${isDark
      ? 'bg-[#0f0f16] group-hover:bg-[#13131f]'
      : 'bg-white/80 backdrop-blur-xl group-hover:bg-white'
      }`}>
      {/* WIP Status Badge */}
      {isWip ? (
        <div className="absolute top-0 right-0 p-4 text-yellow-500 flex items-center gap-2">
          <Loader2 size={18} className="animate-spin" />
          <span className="text-xs font-bold uppercase tracking-wider">Processing</span>
        </div>
      ) : (
        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity text-purple-500">
          <ExternalLink size={20} />
        </div>
      )}

      <h3 className={`text-xl md:text-2xl font-bold mb-3 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {project.title}
      </h3>

      <p className={`mb-6 text-sm leading-relaxed transition-colors ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.split(', ').map((t, i) => (
          <span key={i} className={`text-xs px-3 py-1 rounded-full font-medium ${isDark
            ? 'bg-purple-500/10 text-purple-300'
            : 'bg-purple-100 text-purple-700'
            }`}>
            {t}
          </span>
        ))}
      </div>

      {project.collaborators && (
        <div className={`mb-4 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
          <div className={`flex items-start gap-2 text-xs ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
            <Users size={14} className="mt-0.5 shrink-0" />
            <span>Collab: {project.collaborators}</span>
          </div>
        </div>
      )}

      <div className={`flex items-center gap-2 text-xs font-mono ${isDark ? 'text-gray-500' : 'text-slate-400'
        } ${!project.collaborators ? 'mt-6 pt-4 border-t ' + (isDark ? 'border-white/5' : 'border-slate-100') : ''}`}>
        <Cpu size={14} />
        <span>Status: {project.accuracy}</span>
      </div>
    </div>
  </div>
);

// --- SYSTEM LOGS MODULE ---
const SystemLogs = ({ isDark }) => {
  const [logs, setLogs] = useState([
    { text: "System initialized...", type: "info" },
    { text: "Loading neural weights...", type: "info" }
  ]);
  const logsEndRef = useRef(null);

  useEffect(() => {
    const possibleLogs = [
      { text: "Optimizing coffee intake...", type: "warn" },
      { text: "Fetching latest arXiv papers...", type: "info" },
      { text: "Running gradient descent...", type: "success" },
      { text: "Recruiter signal detected...", type: "success" },
      { text: "Compiling React components...", type: "info" },
      { text: "Checking system integrity...", type: "info" },
      { text: "Updating CV tensors...", type: "warn" },
      { text: "Refining hyperparameters...", type: "success" }
    ];

    const interval = setInterval(() => {
      const randomLog = possibleLogs[Math.floor(Math.random() * possibleLogs.length)];
      setLogs(prev => {
        const newLogs = [...prev, randomLog];
        if (newLogs.length > 6) newLogs.shift(); // Keep only last 6 logs
        return newLogs;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="mb-24 max-w-3xl mx-auto px-4">
      <div className="flex items-center gap-4 mb-8 justify-center">
        <div className={`p-3 rounded-xl ${isDark ? 'bg-green-500/10 text-green-400' : 'bg-green-100 text-green-600'}`}>
          <Activity size={24} />
        </div>
        <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Live Neural Activity
        </h2>
      </div>

      <div className={`rounded-xl border p-4 font-mono text-xs md:text-sm ${isDark ? 'bg-black border-white/10 text-green-400' : 'bg-slate-900 border-slate-800 text-green-400'
        }`}>
        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2 opacity-50">
          <Terminal size={14} />
          <span>system_status.log</span>
        </div>
        <div className="space-y-2 h-32 overflow-hidden relative">
          {logs.map((log, i) => (
            <div key={i} className="flex gap-2 animate-fade-in">
              <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span>
              <span className={
                log.type === 'warn' ? 'text-yellow-400' :
                  log.type === 'success' ? 'text-green-400' : 'text-blue-400'
              }>
                {log.type.toUpperCase()}
              </span>
              <span className="truncate">{log.text}</span>
            </div>
          ))}
          <div ref={logsEndRef} />
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

// --- INFERENCE ENGINE MODULE ---
const InferenceEngine = ({ isDark }) => {
  const [params, setParams] = useState({
    coffee: 70,
    vibe: 85,
    challenges: 80
  });

  const [probability, setProbability] = useState(0);

  useEffect(() => {
    // Simple mock calculation logic
    const score = (params.coffee * 0.2) + (params.vibe * 0.4) + (params.challenges * 0.4);
    setProbability(Math.round(score));
  }, [params]);

  return (
    <section className="mb-24 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-12 justify-center">
        <div className={`p-3 rounded-xl ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-600'}`}>
          <Sliders size={24} />
        </div>
        <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Run Inference
        </h2>
      </div>

      {/* Optimized padding and radius for concentric look */}
      <div className={`p-2 rounded-3xl ${isDark ? 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20' : 'bg-gradient-to-br from-cyan-100 to-purple-100'}`}>
        <div className={`rounded-2xl p-6 md:p-10 ${isDark ? 'bg-[#0f0f16]' : 'bg-white'} transition-all`}>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Controls */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>Coffee Quality</span>
                  <span className={isDark ? 'text-cyan-400' : 'text-cyan-600'}>{params.coffee}%</span>
                </div>
                <input
                  type="range"
                  min="0" max="100"
                  value={params.coffee}
                  onChange={(e) => setParams({ ...params, coffee: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 touch-none"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>Team Vibe</span>
                  <span className={isDark ? 'text-purple-400' : 'text-purple-600'}>{params.vibe}%</span>
                </div>
                <input
                  type="range"
                  min="0" max="100"
                  value={params.vibe}
                  onChange={(e) => setParams({ ...params, vibe: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 touch-none"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>Challenging Problems</span>
                  <span className={isDark ? 'text-pink-400' : 'text-pink-600'}>{params.challenges}%</span>
                </div>
                <input
                  type="range"
                  min="0" max="100"
                  value={params.challenges}
                  onChange={(e) => setParams({ ...params, challenges: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-pink-500 touch-none"
                />
              </div>
            </div>

            {/* Result */}
            <div className="text-center relative">
              <div className={`absolute inset-0 blur-3xl opacity-20 ${probability > 90 ? 'bg-green-500' : 'bg-purple-500'}`}></div>
              <div className="relative z-10">
                <p className={`text-sm uppercase tracking-widest mb-4 font-bold ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Join Probability</p>
                <div className={`text-7xl md:text-8xl font-black mb-4 transition-all duration-300 ${probability > 90
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 scale-110'
                  : isDark ? 'text-white' : 'text-slate-900'
                  }`}>
                  {probability}%
                </div>

                <div className={`h-12 flex items-center justify-center`}>
                  {probability > 90 ? (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 font-bold animate-bounce text-sm md:text-base">
                      <Zap size={16} /> Ready to Deploy!
                    </span>
                  ) : (
                    <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                      Adjust hyperparameters to optimize fit.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// --- SENTIMENT LAB MODULE ---
const SentimentLab = ({ isDark }) => {
  const [inputText, setInputText] = useState("");
  const [analysis, setAnalysis] = useState({ score: 0, label: "Neutral", isToxic: false });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Simple heuristic keywords
  const positiveWords = ["hire", "great", "good", "amazing", "impressive", "love", "smart", "cool", "best", "excellent"];
  const negativeWords = ["bad", "hate", "ugly", "slow", "bug", "terrible", "worst", "boring"];
  const toxicWords = ["stupid", "dumb", "idiot", "useless"]; // Educational purpose only

  useEffect(() => {
    if (!inputText) {
      setAnalysis({ score: 0, label: "Neutral", isToxic: false });
      return;
    }

    setIsAnalyzing(true);
    const timer = setTimeout(() => {
      const lowerText = inputText.toLowerCase();
      let score = 0;
      let label = "Neutral";
      let isToxic = false;

      // Check Toxicity
      if (toxicWords.some(word => lowerText.includes(word))) {
        isToxic = true;
      }

      // Calculate Sentiment
      positiveWords.forEach(word => { if (lowerText.includes(word)) score += 1; });
      negativeWords.forEach(word => { if (lowerText.includes(word)) score -= 1; });

      if (score > 0) label = "Positive";
      if (score < 0) label = "Negative";

      setAnalysis({ score, label, isToxic });
      setIsAnalyzing(false);
    }, 600); // Simulate processing delay

    return () => clearTimeout(timer);
  }, [inputText]);

  return (
    <section className="mb-24 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-12 justify-center">
        <div className={`p-3 rounded-xl ${isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
          <ScanFace size={24} />
        </div>
        <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Neural Sentiment Lab
        </h2>
      </div>

      {/* Optimized padding and radius for concentric look */}
      <div className={`grid md:grid-cols-2 gap-8 p-2 rounded-3xl ${isDark ? 'bg-gradient-to-br from-indigo-500/20 to-cyan-500/20' : 'bg-gradient-to-br from-indigo-100 to-cyan-100'}`}>

        {/* Input Area */}
        <div className={`rounded-2xl p-6 md:p-8 ${isDark ? 'bg-[#0f0f16]' : 'bg-white'}`}>
          <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <MessageSquare size={18} /> Input Text
          </h3>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type something here (e.g. 'This portfolio is amazing, hire him now!')"
            className={`w-full h-40 bg-transparent border rounded-xl p-4 focus:outline-none transition-all resize-none ${isDark
              ? 'border-white/20 text-white focus:border-indigo-500 placeholder-gray-600'
              : 'border-slate-300 text-slate-900 focus:border-indigo-500 placeholder-slate-400'
              }`}
          />
        </div>

        {/* Output/Analysis Area */}
        <div className={`rounded-2xl p-6 md:p-8 flex flex-col justify-center relative overflow-hidden ${isDark ? 'bg-[#0f0f16]' : 'bg-white'}`}>

          {/* Background Grid Animation */}
          <div className={`absolute inset-0 opacity-10 ${isDark ? 'bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]' : 'bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:14px_24px]'}`}></div>

          <div className="relative z-10 space-y-6">

            {/* Sentiment Status */}
            <div>
              <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                Detected Sentiment
              </p>
              <div className={`flex items-center gap-3 text-3xl font-black ${isAnalyzing ? 'animate-pulse opacity-50' : ''
                } ${analysis.label === 'Positive' ? 'text-green-500' :
                  analysis.label === 'Negative' ? 'text-red-500' :
                    isDark ? 'text-white' : 'text-slate-700'
                }`}>
                {analysis.label === 'Positive' && <Sparkles size={28} />}
                {analysis.label === 'Negative' && <Activity size={28} />}
                {analysis.label === 'Neutral' && <Brain size={28} />}
                {isAnalyzing ? "Processing..." : analysis.label}
              </div>
            </div>

            {/* Toxicity Check */}
            <div>
              <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                Toxicity Filter
              </p>
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold border ${analysis.isToxic
                ? 'bg-red-500/10 text-red-500 border-red-500/20'
                : 'bg-green-500/10 text-green-500 border-green-500/20'
                }`}>
                {analysis.isToxic ? <Shield size={14} /> : <Shield size={14} />}
                {analysis.isToxic ? "Unsafe Content" : "Safe"}
              </div>
            </div>

            {/* Simulated Confidence Graph */}
            <div>
              <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                Confidence Score
              </p>
              <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ease-out ${analysis.label === 'Positive' ? 'bg-green-500' :
                    analysis.label === 'Negative' ? 'bg-red-500' : 'bg-gray-500'
                    }`}
                  style={{ width: inputText ? '98%' : '5%' }}
                ></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

// --- MAIN APPLICATION ---

const App = () => {
  const [isDark, setIsDark] = useState(true);
  const canvasRef = useRef(null);

  // Canvas Animation Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w, h, particles, animationFrameId;
    // Shooting star object
    let shootingStar = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      active: false,
      timeout: 0
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      createParticles();
    };

    const createParticles = () => {
      const particleCount = Math.floor(window.innerWidth < 768 ? window.innerWidth / 15 : window.innerWidth / 20);
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 1
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      const particleColor = isDark ? 'rgba(139, 92, 246, 0.5)' : 'rgba(124, 58, 237, 0.4)';
      const lineColorRGB = isDark ? '139, 92, 246' : '124, 58, 237';

      ctx.fillStyle = particleColor;

      // Shooting Star Logic
      if (!shootingStar.active) {
        if (Math.random() < 0.005) { // Rare chance per frame to start
          // Initialize star
          shootingStar.x = Math.random() * w;
          shootingStar.y = Math.random() * h * 0.5; // Start in top half
          shootingStar.vx = (Math.random() + 1) * 4; // Fast speed
          shootingStar.vy = (Math.random() + 0.5) * 2;
          shootingStar.active = true;
        }
      } else {
        // Move star
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;

        // Draw star
        const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, shootingStar.x - shootingStar.vx * 20, shootingStar.y - shootingStar.vy * 20);
        grad.addColorStop(0, isDark ? "rgba(255, 255, 255, 1)" : "rgba(124, 58, 237, 1)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.vx * 15, shootingStar.y - shootingStar.vy * 15);
        ctx.stroke();

        // Reset if off screen
        if (shootingStar.x > w + 100 || shootingStar.y > h + 100) {
          shootingStar.active = false;
        }
      }

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const connectDistance = window.innerWidth < 768 ? 90 : 120;

          if (dist < connectDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColorRGB}, ${1 - dist / connectDistance})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  // Function to download portfolio data as JSON
  const downloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(PORTFOLIO_DATA, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "portfolio_data.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-purple-500 selection:text-white relative transition-colors duration-500 ${isDark ? 'bg-[#0a0a0f] text-white' : 'bg-[#f8fafc] text-slate-900'
      }`}>

      <ThemeToggle isDark={isDark} toggle={() => setIsDark(!isDark)} />

      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-500"
        style={{ opacity: isDark ? 0.4 : 0.6, width: '100%', height: '100%' }}
      />

      <div className="relative z-10 container mx-auto px-6 py-12 md:py-20 max-w-5xl">

        {/* HERO SECTION */}
        <div className="flex flex-col items-start justify-center min-h-[60vh] md:min-h-[70vh]">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm mb-6 md:mb-8 backdrop-blur-md border transition-colors ${isDark
            ? 'bg-purple-500/10 border-purple-500/20 text-purple-300'
            : 'bg-white border-purple-200 text-purple-700 shadow-sm'
            }`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Running Inference on Reality
          </div>

          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-6 leading-tight">
            <span className={`bg-clip-text text-transparent bg-gradient-to-r ${isDark ? 'from-white via-purple-200 to-purple-600' : 'from-slate-900 via-purple-800 to-purple-600'
              }`}>
              {PORTFOLIO_DATA.name}
            </span>
            <span className="text-purple-500">.</span>
          </h1>

          <p className={`text-lg md:text-2xl max-w-2xl leading-relaxed mb-8 md:mb-10 transition-colors ${isDark ? 'text-gray-400' : 'text-slate-600'
            }`}>
            {PORTFOLIO_DATA.role}. <br />
            <span className={isDark ? 'text-purple-400/80' : 'text-purple-600'}>{PORTFOLIO_DATA.bio}</span>
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-16 items-center md:items-start w-full">
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <a
                href={PORTFOLIO_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 md:flex-initial px-6 py-4 rounded-full font-bold hover:scale-105 transition-transform flex justify-center items-center gap-2 shadow-xl shadow-purple-500/20 w-full sm:w-auto ${isDark
                  ? 'bg-white text-black'
                  : 'bg-slate-900 text-white'
                  }`}>
                <Download size={18} /> Export Weights
              </a>
              <button
                onClick={downloadJson}
                className={`px-4 py-4 rounded-full font-bold hover:scale-105 transition-transform flex justify-center items-center gap-2 border w-full sm:w-auto ${isDark
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-slate-300 text-slate-900 hover:bg-slate-100'
                  }`}
                title="Download Resume as JSON"
              >
                <FileJson size={18} />
                <span className="inline">GET /resume.json</span>
              </button>
            </div>

            <div className="flex gap-4 w-full md:w-auto justify-center md:justify-start">
              <SocialLink icon={Github} href={PORTFOLIO_DATA.socials.github} isDark={isDark} />
              <SocialLink icon={Linkedin} href={PORTFOLIO_DATA.socials.linkedin} isDark={isDark} />
              <SocialLink icon={Mail} href={`mailto:${PORTFOLIO_DATA.socials.email}`} isDark={isDark} />
              <SocialLink icon={Instagram} href={PORTFOLIO_DATA.socials.instagram} isDark={isDark} />
            </div>
          </div>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-24 md:mb-32">
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <div key={idx} className={`border p-4 md:p-6 rounded-3xl backdrop-blur-xl hover:-translate-y-1 transition-all duration-300 ${isDark
              ? 'bg-white/5 border-white/5 hover:bg-white/10'
              : 'bg-white/60 border-slate-200 hover:bg-white hover:shadow-lg hover:shadow-purple-500/5'
              }`}>
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-purple-400 to-blue-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </h3>
              <p className={`text-[10px] md:text-xs font-semibold tracking-wider uppercase ${isDark ? 'text-gray-500' : 'text-slate-400'
                }`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* SKILLS SECTION */}
        <section className="mb-24 md:mb-32">
          <div className="flex items-center gap-4 mb-8 md:mb-12">
            <div className={`p-3 rounded-xl ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
              <Cpu size={24} />
            </div>
            <h2 className={`text-2xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Tech Stack
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {PORTFOLIO_DATA.skills.map((skill, idx) => (
              <div key={idx} className={`px-4 py-2 md:px-6 md:py-3 text-sm md:text-base rounded-full font-medium transition-all duration-300 ${isDark
                ? 'bg-white/5 border border-white/10 text-gray-300 hover:border-purple-500/50 hover:text-purple-300'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-purple-500/50 hover:text-purple-600 hover:shadow-sm'
                }`}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section className="mb-24 md:mb-32">
          <div className="flex items-center gap-4 mb-12">
            <div className={`p-3 rounded-xl ${isDark ? 'bg-green-500/10 text-green-400' : 'bg-green-100 text-green-600'}`}>
              <GitBranch size={24} />
            </div>
            <h2 className={`text-2xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Training History
            </h2>
          </div>
          <div className="max-w-3xl">
            {TIMELINE_DATA.map((item, idx) => (
              <TimelineItem key={idx} item={item} isDark={isDark} index={idx} />
            ))}
          </div>
        </section>

        {/* NEW: CERTIFICATIONS (MODEL CHECKPOINTS) */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className={`p-3 rounded-xl ${isDark ? 'bg-yellow-500/10 text-yellow-400' : 'bg-yellow-100 text-yellow-600'}`}>
              <Award size={24} />
            </div>
            <h2 className={`text-2xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Model Checkpoints
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.certifications.map((cert, idx) => (
              <CertificationCard key={idx} cert={cert} isDark={isDark} />
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-8 md:mb-12">
            <div className={`p-3 rounded-xl ${isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
              <Network size={24} />
            </div>
            <h2 className={`text-2xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Projects
            </h2>
          </div>
          {/* Completed Projects */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {PORTFOLIO_DATA.projects.map((project, idx) => (
              <ProjectCard key={idx} project={project} isDark={isDark} isWip={false} />
            ))}
          </div>

          {/* Projects Under Process */}
          <div className="mt-16">
            <div className="flex items-center gap-4 mb-8">
              <div className={`p-2 rounded-lg ${isDark ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-100 text-orange-600'}`}>
                <Loader2 size={20} className="animate-spin-slow" />
              </div>
              <h3 className={`text-xl font-bold uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Projects Under Process
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PORTFOLIO_DATA.wipProjects.map((project, idx) => (
                <ProjectCard key={`wip-${idx}`} project={project} isDark={isDark} isWip={true} />
              ))}
            </div>
          </div>
        </section>

        {/* INFERENCE ENGINE */}
        <InferenceEngine isDark={isDark} />

        {/* NEW: SENTIMENT LAB */}
        <SentimentLab isDark={isDark} />

        {/* SYSTEM LOGS (Added at bottom) */}
        <SystemLogs isDark={isDark} />

        {/* FOOTER */}
        <footer className={`text-center py-12 border-t transition-colors ${isDark ? 'border-white/5 text-gray-600' : 'border-slate-200 text-slate-400'
          }`}>
          <p className="text-sm font-medium">
            Backpropagating through life • {new Date().getFullYear()}
          </p>
        </footer>

      </div>
    </div>
  );
};

export default App;


