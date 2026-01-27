"use client";

import { Mail, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();
  const [showTechModal, setShowTechModal] = useState(false);

  const techCategories = {
    "Programming Languages": [
      "C++",
      "JavaScript",
      "TypeScript",
      "Python",
      "SQL",
      "C",
      "C#",
    ],
    "Frontend Development": [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Material Icons",
    ],
    "Backend & APIs": [
      "Node.js",
      "Express.js",
      ".NET Core",
      "REST APIs",
      "JWT",
      "WebSocket",
    ],
    Databases: ["MongoDB", "MySQL", "DynamoDB", "GraphQL"],
    Testing: ["Unit Testing", "Postman API Testing"],
    "Development Tools": [
      "Git",
      "GitHub",
      "Visual Studio",
      "VS Code",
      "MongoDB Atlas",
      "MySQL Workbench",
    ],
    Architecture: ["MVC", "Component Design", "Modular Routing"],
    Methodologies: ["Agile", "Scrum", "TDD", "SDLC"],
    Compliance: ["ISO 9001", "ISO 27001"],
    OS: ["Linux", "Windows", "CLI"],
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 overflow-hidden bg-[#f8fafc]"
      >
        {/* Subtle Background Decorative Elements */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-slate-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-slate-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        {/* Refined Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

        <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center space-y-8 md:space-y-12">
            
            {/* Minimalist Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-200 rounded-full shadow-sm animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-500"></span>
              </span>
              <span className="text-slate-600 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
                Available for new opportunities
              </span>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 md:gap-20 w-full">
              <div className="flex-1 text-center lg:text-left space-y-6 md:space-y-8">
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black text-slate-950 leading-[0.85] tracking-tight uppercase italic flex flex-col items-center lg:items-start">
                  <span className="relative">
                    RAHUL
                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-900/10 -z-10"></span>
                  </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-500 via-slate-800 to-slate-950">
                    KUMAR
                  </span>
                </h1>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-slate-500 text-sm md:text-lg font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-2">WEB</span>
                  <span className="text-slate-300 hidden sm:block">•</span>
                  <span className="flex items-center gap-2">APP</span>
                  <span className="text-slate-300 hidden sm:block">•</span>
                  <span className="flex items-center gap-2">DESKTOP</span>
                  <span className="text-slate-300 hidden sm:block">•</span>
                  <span className="flex items-center gap-2">AI/ML</span>
                  <span className="text-slate-300 hidden sm:block">•</span>
                  <span className="flex items-center gap-2">IOT</span>
                  <span className="text-slate-300 hidden sm:block">•</span>
                  <span className="flex items-center gap-2">AWS</span>
                  <span className="text-slate-300 hidden sm:block">•</span>
                  <span className="flex items-center gap-2">CLOUD</span>
                </div>

                <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 italic">
                  "I am a <span className="text-slate-900 font-bold not-italic">Full Stack Architect</span> crafting high-performance digital ecosystems. 
                  My craft lies at the intersection of complex cloud-native logic and immersive web interfaces—transforming industrial-scale engineering into seamless, human-centric experiences."
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 w-full sm:w-auto">
                  <a
                    href="#projects"
                    className="group relative px-10 py-5 bg-slate-900 text-white font-black uppercase tracking-tighter text-lg rounded-2xl hover:scale-105 transition-all duration-300 overflow-hidden w-full sm:w-auto text-center shadow-2xl shadow-slate-200"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Selected Works
                      <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                    </span>
                  </a>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setShowTechModal(true)}
                      className="flex-1 sm:flex-none px-8 py-5 bg-white border border-slate-200 text-slate-900 font-bold uppercase tracking-widest text-xs rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:translate-y-1"
                    >
                      Stacks
                    </button>
                    <a
                      href="#bio"
                      className="flex-1 sm:flex-none px-8 py-5 bg-white border border-slate-200 text-slate-900 font-bold uppercase tracking-widest text-xs rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:translate-y-1 text-center"
                    >
                      Bio
                    </a>
                  </div>
                </div>
              </div>

              {/* Profile Image Container */}
              <div className="relative group w-full max-w-[320px] sm:max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden">
                <div className="absolute inset-0 bg-slate-200 animate-pulse"></div>
                <img 
                  src="/profile.jpg" 
                  alt="Rahul Kumar" 
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-slate-900/60 to-transparent">
                  <p className="text-white text-xs font-black uppercase tracking-[0.3em] opacity-80 mb-1">Developer — 2026</p>
                  <p className="text-white text-2xl font-black italic tracking-tighter">BASED IN INDIA</p>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 pt-12 border-t border-slate-200 w-full">
              {[
                { label: "Projects", value: "12+" },
                { label: "Experience", value: "01+" },
                { label: "Clients", value: "05+" },
                { label: "Tools", value: "25+" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter italic">{stat.value}</p>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-30">
          <div className="w-[1px] h-12 bg-slate-400"></div>
          <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Scroll</span>
        </div>
      </section>

      {/* TECHNOLOGIES MODAL */}
      {showTechModal && (
        <div className="fixed inset-0 bg-slate-900/10 backdrop-blur-sm flex justify-center items-center z-[999] p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-md max-h-[90vh] p-8 shadow-2xl overflow-y-auto relative">
            <button
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors"
              onClick={() => setShowTechModal(false)}
            >
              <X size={24} />
            </button>

            <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tighter italic uppercase">
              Technology Stack
            </h2>

            <div className="space-y-8">
              {Object.entries(techCategories).map(([category, items]) => (
                <div key={category}>
                  <p className="text-slate-400 font-bold mb-4 text-[10px] uppercase tracking-[0.2em]">{category}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <div
                        key={tech}
                        className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 text-xs font-bold uppercase tracking-tight"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
