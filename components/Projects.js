"use client";

import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const projects = [
    {
      title: 'IOT-IMS - GEOCON INFRASTRUCTURE',
      description: 'Unified control plane for industrial IoT nodes. Orchestrates device lifecycle, real-time telemetry processing, and automated firmware updates at scale.',
      technologies: ['React.js', 'WebSockets', 'Edge Computing', 'IoT'],
      liveLink: 'https://iot-ims.d1uv2nff4szdeg.amplifyapp.com/',
      githubLink: 'https://github.com/RahulCodes01',
      images: [
        '/images/projects/iot-ims-1.png',
        '/images/projects/iot-ims-2.png',
      ],
      awsServices: ['Amplify', 'IoT Core', 'Lambda', 'DynamoDB'],
    },
    {
      title: 'RDPMS - PREVENTIVE MAINTENANCE',
      description: 'Enterprise monitoring platform for IPS devices. Uses predictive analytics to detect hardware anomalies and prevent industrial downtime.',
      technologies: ['Next.js', 'MERN Stack', 'WebSockets'],
      liveLink: 'https://rdpms-host.d2j3t1mw4idx4u.amplifyapp.com',
      githubLink: 'https://github.com/RahulCodes01/rdpms',
      images: [
        '/images/projects/rdpms1.jpg',
        '/images/projects/rdpms2.jpg',
        '/images/projects/rdpms3.jpg',
      ],
      awsServices: ['S3', 'EC2', 'Route 53', 'CloudFront'],
    },
    {
      title: 'RMS - RAILWAY MONITORING SYSTEM',
      description: 'Real-time monitoring dashboard for Indian Railways Integrated Passenger Information System with live asset tracking.',
      technologies: ['Next.js', 'Handlebars.js', 'WebSockets', 'RBAC'],
      liveLink: 'https://rms-f1.vercel.app',
      githubLink: 'https://github.com/RahulCodes01',
      images: [
        '/images/projects/rms1.jpg',
        '/images/projects/rms2.jpg',
      ],
      awsServices: ['SES', 'SNS', 'CloudWatch'],
    },
    {
      title: 'HOTELIER - LUXURY HOSPITALITY',
      description: 'A comprehensive hotel management platform with real-time room availability, specialized suite booking, and integrated service orchestration for modern hospitality.',
      technologies: ['React.js', 'Netlify', 'UI/UX Design', 'API Integration'],
      liveLink: 'https://hotelproject011.netlify.app/',
      githubLink: 'https://github.com/RahulCodes01',
      images: [
        '/images/projects/hotek1.png',
        '/images/projects/hotel-2.png',
      ],
      awsServices: ['S3 (Assets)', 'CloudFront'],
    },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(
    projects.map(() => 0)
  );

  const nextImage = (projectIndex) => {
    setCurrentImageIndex((prev) => {
      const newIndices = [...prev];
      newIndices[projectIndex] = (newIndices[projectIndex] + 1) % projects[projectIndex].images.length;
      return newIndices;
    });
  };

  const prevImage = (projectIndex) => {
    setCurrentImageIndex((prev) => {
      const newIndices = [...prev];
      newIndices[projectIndex] = 
        (newIndices[projectIndex] - 1 + projects[projectIndex].images.length) % 
        projects[projectIndex].images.length;
      return newIndices;
    });
  };

  return (
    <section id="projects" className="py-24 px-6 bg-white overflow-hidden relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-40"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-50 border border-slate-200 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Engineering Portfolio</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter uppercase italic">
            CASE <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">STUDIES</span>
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Bridging high-precision hardware control with scalable cloud-native architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col bg-[#fdfdfd] border border-slate-200 rounded-[2.5rem] overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-700"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={project.images[currentImageIndex[idx]]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
                />
                
                {/* Visual Overlay removed to show real colors */}
                <div className="absolute inset-0 transition-colors duration-700"></div>

                {/* Nav Overlay */}
                {project.images.length > 1 && (
                  <div className="absolute bottom-6 inset-x-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="flex gap-2">
                       <button
                        onClick={(e) => { e.preventDefault(); prevImage(idx); }}
                        className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-slate-900 shadow-xl hover:bg-white transition-all"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={(e) => { e.preventDefault(); nextImage(idx); }}
                        className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-slate-900 shadow-xl hover:bg-white transition-all"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-10 md:p-12 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.awsServices?.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1 bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-md"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase italic leading-tight">
                  {project.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                  {project.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-slate-700 transition-all"
                  >
                    View Project 
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-900 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Code
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

