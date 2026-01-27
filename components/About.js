"use client";

import { User, Code2, Cpu, Globe } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Cloud Architect",
      text: "Specialized in AWS cloud-native solutions, designing systems that are resilient, scalable, and globally available."
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      title: "Industrial IoT",
      text: "Bridging the gap between physical hardware and digital intelligence through complex telemetry and control systems."
    },
    {
      icon: <Code2 className="w-5 h-5" />,
      title: "Full Stack Engineer",
      text: "Crafting seamless user experiences backed by robust, high-performance distributed architectures."
    }
  ];

  return (
    <section id="bio" className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        
        {/* Left: Branding/Image placeholder or just a large text */}
        <div className="w-full lg:w-1/3">
           <div className="relative">
              <div className="absolute -inset-4 bg-slate-200 blur-3xl opacity-30"></div>
              <div className="relative bg-white border border-slate-200 rounded-[3rem] p-12 shadow-sm">
                 <User size={64} className="text-slate-900 mb-8" />
                 <h2 className="text-4xl font-black text-slate-950 tracking-tighter uppercase italic leading-none mb-6">
                    A Passion <br />for Modern <br />Engineering.
                 </h2>
                 <p className="text-slate-500 font-medium leading-relaxed">
                    Based in India, working with global teams to build the next generation of industrial intelligence.
                 </p>
              </div>
           </div>
        </div>

        {/* Right: Detailed Bio */}
        <div className="w-full lg:w-2/3 space-y-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-950 uppercase tracking-widest italic">Personal Bio</h3>
            <p className="text-slate-600 text-lg md:text-xl font-medium leading-[1.6]">
              I am a solution-driven Software Engineer with a deep obsession for 
              <span className="text-slate-900 font-bold"> distributed systems</span> and 
              <span className="text-slate-900 font-bold"> industrial automation</span>. 
              My journey is defined by a relentless pursuit of engineering excellence—converting 
              complex hardware signals into elegant, scalable cloud architectures.
            </p>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed">
              Whether it's orchestrating thousands of IoT nodes on AWS or building intuitive 
              dashboards for mission-critical operations, I focus on performance, 
              security, and human-centric design. I don't just write code; I build 
              systems that solve real-world industrial challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, i) => (
              <div key={i} className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-md transition-all group">
                <div className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-xl text-slate-900 mb-6 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h4 className="text-sm font-black text-slate-950 uppercase tracking-widest mb-3">{item.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
