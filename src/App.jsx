import React, { useState, useRef, useEffect } from 'react';
import {
  Layers,
  ChevronLeft,
  ChevronDown,
  FileText,
  Search,
  Maximize2
} from 'lucide-react';

// Generate data for 9 case studies using the provided titles
const generateInitialCaseStudies = () => {
  const caseTitles = [
    "UrbanKart – Quick commerce strategy and logistics",
    "Sweet Crumbs Bakery – Business turnaround",
    "FreshBite Foods – Healthy food startup scaling",
    "VoltRide – Electric scooter expansion",
    "TechNova Solutions – HR crisis in a tech firm",
    "FreshBasket Foods – Supply chain disruption",
    "LearnSphere – AI EdTech platform launch",
    "EcoRide Mobility – Electric mobility platform growth",
    "StyleHub – Omnichannel retail transformation"
  ];

  return caseTitles.map((title, index) => {
    const num = index + 1;
    return {
      id: num,
      number: num,
      title: title,
      content: `
        <div style="padding: 10px 0;">
          <p style="font-size: 1.125rem; color: #6b7280; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Case Study ${num}</p>
          <hr class="my-6 border-gray-200" />
          <p style="font-size: 1.125rem; color: #374151; line-height: 1.8;">
            This is the placeholder document for <strong>${title}</strong>.
            <br/><br/>
            When you provide the specific participant details or full case study text, it will be injected here for your participants to review during the event.
          </p>
        </div>
      `
    };
  });
};

// --- COMPONENTS ---

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'document'
  const [caseStudies] = useState(() => generateInitialCaseStudies());
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [showParticipants, setShowParticipants] = useState(false); // Modal
  const [participants, setParticipants] = useState(Array(16).fill('')); // Array to store 16 names

  const scrollContainerRef = useRef(null);

  // Scroll to top whenever the view changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [currentView]);

  // Navigation Handlers
  const handleStudyClick = (study) => {
    setSelectedStudy(study);
    setCurrentView('document');
  };

  const goBack = () => {
    setCurrentView('home');
    setSelectedStudy(null);
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const handleParticipantChange = (index, value) => {
    const updated = [...participants];
    updated[index] = value;
    setParticipants(updated);
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-cover bg-center font-sans text-gray-800 selection:bg-blue-300 relative flex flex-col anim-blur-reveal"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")' }}>

      {/* Apple Style Top Menu Bar */}
      <div className="w-full h-8 bg-white/40 backdrop-blur-md flex items-center px-2 sm:px-4 shadow-sm border-b border-white/20 z-50 shrink-0 overflow-x-auto no-scrollbar">
        <div className="flex space-x-3 sm:space-x-4 text-xs font-semibold text-gray-800 items-center whitespace-nowrap min-w-max">
          <span className="cursor-default pl-1"> Case Studies</span>
          <span className="cursor-default hover:text-white transition-colors">File</span>
          <span className="cursor-pointer hover:text-white transition-colors" onClick={toggleFullScreen}>View Fullscreen</span>
          <span className="cursor-pointer hover:text-white transition-colors pr-2" onClick={() => setShowParticipants(true)}>Participants (0)</span>
        </div>
      </div>

      {/* Main Scrollable Content Area */}
      <div ref={scrollContainerRef} className="flex-1 w-full overflow-y-auto custom-scrollbar scroll-smooth">

        {/* VIEW 1: HOME SCREEN (TWO-SLIDE SCROLL) */}
        {currentView === 'home' && (
          <div className="w-full flex flex-col anim-pop relative">

            {/* Slide 1: Hero Intro Screen */}
            <div className="w-full flex flex-col items-center justify-center relative px-4 sm:px-6" style={{ minHeight: 'calc(100vh - 2rem)' }}>
              <div className="text-center -mt-16 sm:-mt-8">
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight drop-shadow-2xl mb-4 md:mb-6 leading-tight">
                  ADDHRITA 2026<br className="hidden sm:block" />
                  <span className="sm:hidden"> </span>BIZ CASE QUEST
                </h1>
              </div>

              {/* Bouncing Scroll Down Indicator */}
              <div className="absolute bottom-6 sm:bottom-12 flex flex-col items-center animate-bounce text-white/80">
                <span className="text-xs sm:text-sm font-bold tracking-widest uppercase mb-1 sm:mb-2">Scroll Down</span>
                <ChevronDown size={28} className="sm:w-[32px] sm:h-[32px]" />
              </div>
            </div>

            {/* Slide 2: 9 Numbers Grid Area */}
            <div className="w-full flex flex-col items-center justify-center py-16 px-4 md:py-24 md:px-6" style={{ minHeight: 'calc(100vh - 2rem)' }}>
              <div className="text-center mb-10 md:mb-16 shrink-0">
                <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-medium drop-shadow-md">Select a case study to begin</p>
              </div>

              <div className="w-full max-w-5xl mx-auto flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10">

                {caseStudies.map((study) => (
                  <button
                    key={study.id}
                    onClick={() => handleStudyClick(study)}
                    className="group relative overflow-hidden w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 shrink-0 rounded-2xl md:rounded-3xl backdrop-blur-xl border transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center text-3xl sm:text-5xl md:text-6xl font-bold drop-shadow-lg shadow-xl bg-white/20 border-white/30 text-white hover:bg-white/40 hover:shadow-2xl"
                  >
                    {study.number}
                  </button>
                ))}

              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: CASE STUDY DOCUMENT VIEW (macOS Window Style) */}
        {currentView === 'document' && selectedStudy && (
          <div className="w-full max-w-7xl mx-auto px-2 py-4 sm:px-6 sm:py-8 min-h-[calc(100vh-2rem)] flex flex-col items-center justify-center anim-slide-up relative">

            <div className="w-full max-w-5xl flex items-center mb-3 sm:mb-4 shrink-0 px-2 sm:px-0">
              <button
                onClick={goBack}
                className="flex items-center space-x-1 sm:space-x-2 bg-white/20 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full hover:bg-white/30 active:scale-95 transition-all border border-white/20 text-white text-sm sm:text-base"
              >
                <ChevronLeft size={18} className="sm:w-[20px] sm:h-[20px]" />
                <span className="font-medium">Back</span>
              </button>
            </div>

            {/* mac Style Window */}
            <div className="bg-white/95 backdrop-blur-3xl rounded-xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col w-full max-w-5xl flex-1 relative min-h-[75vh] sm:min-h-[80vh]">

              {/* Window Header */}
              <div className="h-10 sm:h-12 bg-gray-100/80 border-b border-gray-200 flex items-center px-3 sm:px-4 justify-between select-none shrink-0">
                <div className="flex space-x-1.5 sm:space-x-2 shrink-0">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-600 active:scale-90 transition-transform" onClick={goBack} title="Close"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400 cursor-pointer hover:bg-yellow-500 active:scale-90 transition-transform" title="Minimize"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 cursor-pointer hover:bg-green-600 active:scale-90 transition-transform" onClick={toggleFullScreen} title="Toggle Fullscreen"></div>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 font-medium text-xs sm:text-sm truncate mx-2 justify-center flex-1">
                  <FileText size={14} className="hidden sm:block shrink-0 sm:w-[16px] sm:h-[16px]" />
                  <span className="truncate">Case_Study_{selectedStudy.number}.pdf</span>
                </div>
                <div className="flex space-x-2 sm:space-x-3 text-gray-500 shrink-0">
                  <Search size={14} className="cursor-pointer hover:text-gray-800 active:scale-90 transition-transform hidden sm:block sm:w-[16px] sm:h-[16px]" />
                  <Maximize2 size={14} className="cursor-pointer hover:text-gray-800 active:scale-90 transition-transform sm:w-[16px] sm:h-[16px]" onClick={toggleFullScreen} title="Toggle Fullscreen" />
                </div>
              </div>

              {/* Document Content Area */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-12 bg-white document-content">
                <div className="max-w-4xl mx-auto">

                  {/* Title Header inside doc */}
                  <div className="mb-6 sm:mb-8 text-center border-b pb-6 sm:pb-8">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 mt-2 sm:mt-4">
                      {selectedStudy.title}
                    </h1>
                  </div>

                  {/* Render content */}
                  {selectedStudy.content.includes('<') ? (
                    <div
                      className="prose prose-sm sm:prose-base md:prose-lg prose-indigo max-w-none text-gray-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: selectedStudy.content }}
                    />
                  ) : (
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {selectedStudy.content}
                    </p>
                  )}

                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Participant Management Modal */}
      {showParticipants && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm anim-pop">
          <div className="bg-white/90 backdrop-blur-3xl rounded-2xl shadow-2xl border border-white/40 w-full max-w-2xl overflow-hidden mx-4">

            {/* Modal Header */}
            <div className="h-12 bg-gray-100/80 border-b border-gray-200 flex items-center px-4 justify-between select-none">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-600 active:scale-90 transition-transform" onClick={() => setShowParticipants(false)} title="Close"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="font-semibold text-gray-700 text-sm">Participant Roster</div>
              <div className="w-12"></div>
            </div>

            {/* 16 Inputs Grid */}
            <div className="p-4 sm:p-6 max-h-[60vh] sm:max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {participants.map((name, index) => (
                  <div key={index} className="flex items-center space-x-2 sm:space-x-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs sm:text-sm font-bold text-gray-600 shrink-0 shadow-inner">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      placeholder={`Participant ${index + 1} Name`}
                      value={name}
                      onChange={(e) => handleParticipantChange(index, e.target.value)}
                      className="flex-1 bg-white border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-800 font-medium text-sm sm:text-base"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Footer / Save Button */}
            <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
              <button
                onClick={() => setShowParticipants(false)}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                Save & Close
              </button>
            </div>

          </div>
        </div>
      )}


    </div>
  );
}