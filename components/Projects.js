import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const projects = [
    {
      title: 'RDPMS - Remote Diagnostics & Preventive Maintenance',
      description: 'Real-time monitoring platform for IPS devices with hierarchical access control and predictive analytics.',
      technologies: ['Next.js', 'MERN', 'AWS DynamoDB', 'WebSockets'],
      liveLink: 'https://rdpms-host.d2j3t1mw4idx4u.amplifyapp.com',
      githubLink: 'https://github.com/RahulCodes01/rdpms',
      images: [
        '/images/projects/rdpms1.jpg',
        '/images/projects/rdpms2.jpg',
        '/images/projects/rdpms3.jpg',
      ],
    },
   
    {
      title: 'RMS - Remote Monitoring System for Indian Railways',
      description: 'Real-time monitoring dashboard for Integrated Passenger Information System with live tracking.',
      technologies: ['Next.js', 'Handlebars.js', 'WebSockets', 'RBAC'],
      liveLink: 'https://rms-f1.vercel.app',
      githubLink: 'https://github.com/RahulCodes01',
      images: [
        '/images/projects/rms1.jpg',
        '/images/projects/rms2.jpg',
        '/images/projects/rms3.jpg',
      ],
    },

     {
      title: 'Plant Disease Detection System',
      description: 'AI/ML system using Python and TensorFlow achieving 93% accuracy in identifying plant diseases.',
      technologies: ['Python', 'TensorFlow', 'React.js', 'REST API'],
      liveLink: 'https://github.com/RahulCodes01/plant-disease-detection-system',
      githubLink: 'https://pdds-gamma.vercel.app/',
      images: [
        '/images/projects/pdds1.jpg',
        '/images/projects/pdds2.jpg',
        '/images/projects/pdds3.jpg',
      ],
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
    <section id="projects" className="py-20 px-6 bg-gradient-to-b from-stone-50 to-amber-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-stone-900 mb-4">Featured Projects</h2>
          <p className="text-stone-600 text-lg">Showcasing my recent work and technical expertise</p>
        </div>

        <div className="space-y-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-gradient-to-br from-stone-50 via-white to-amber-50 border border-amber-200 rounded-xl p-8 hover:border-amber-400 hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="flex-1 space-y-5">
                  <h3 className="text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors">{project.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-amber-100 text-stone-700 text-xs font-medium rounded-full border border-amber-300 hover:border-amber-500 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-stone-900 via-amber-900 to-stone-800 hover:from-stone-800 hover:to-amber-800 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                      <ExternalLink size={18} />
                      View Live
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-amber-400 hover:border-amber-600 text-stone-700 hover:text-stone-900 px-6 py-2.5 rounded-lg font-medium transition-all duration-200 hover:bg-amber-100"
                    >
                      <Github size={18} />
                      Code
                    </a>
                  </div>
                </div>

                <div className="relative w-full lg:w-80 h-56 lg:h-48 rounded-lg overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src={project.images[currentImageIndex[idx]]}
                    alt={`${project.title} preview ${currentImageIndex[idx] + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/400x300/fef3c7/78716c?text=Project+Image';
                    }}
                  />
                  
                  {project.images.length > 1 && (
                    <>
                      <button
                        onClick={() => prevImage(idx)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-stone-900 p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      
                      <button
                        onClick={() => nextImage(idx)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-stone-900 p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                        aria-label="Next image"
                      >
                        <ChevronRight size={20} />
                      </button>
                      
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {project.images.map((_, imgIdx) => (
                          <button
                            key={imgIdx}
                            onClick={() => {
                              setCurrentImageIndex((prev) => {
                                const newIndices = [...prev];
                                newIndices[idx] = imgIdx;
                                return newIndices;
                              });
                            }}
                            className={`w-2 h-2 rounded-full transition-all ${
                              currentImageIndex[idx] === imgIdx
                                ? 'bg-amber-600 w-6'
                                : 'bg-white/70 hover:bg-white'
                            }`}
                            aria-label={`Go to image ${imgIdx + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
