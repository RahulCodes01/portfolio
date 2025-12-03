import { Mail, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full backdrop-blur-sm hover:border-blue-400/60 transition-colors">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-blue-300 text-sm font-medium">Welcome to my portfolio</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">Rahul</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 font-light">
                Full Stack Developer & AI/ML Enthusiast
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
              I build scalable web applications and AI-powered solutions. Passionate about Next.js, React, and creating seamless user experiences. Currently working with modern tech stack to solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#work"
                className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/50 hover:-translate-y-1 flex items-center justify-center gap-2 group"
              >
                View My Work
                <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 border-2 border-gray-500 hover:border-blue-400 text-white font-semibold rounded-lg hover:bg-blue-500/10 transition-all duration-200 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Mail size={20} />
                Get In Touch
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-gray-700/30">
              <div>
                <p className="text-3xl font-bold text-white">10+</p>
                <p className="text-gray-400 text-sm">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">1+</p>
                <p className="text-gray-400 text-sm">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">15+</p>
                <p className="text-gray-400 text-sm">Technologies</p>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Picture */}
          <div className="flex lg:justify-center items-center justify-center mt-8 lg:mt-0">
            <div className="relative w-full max-w-md sm:max-w-sm">
              {/* Glowing Background Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-3xl blur-3xl opacity-40 animate-pulse"></div>
              
              {/* Border Container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-blue-500/30 backdrop-blur-xl p-1 bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                {/* Profile Image */}
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 aspect-square">
                  <img
                    src="/profile.jpg"
                    alt="Rahul Profile"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/500x500?text=Your+Profile+Picture';
                    }}
                  />
                  
                  {/* Overlay with Info */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                    <div className="text-white">
                      <p className="text-2xl font-bold">Rahul</p>
                      <p className="text-blue-300">Full Stack Developer</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech Stack Badge */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-950/80 backdrop-blur-xl border border-blue-500/30 rounded-2xl px-6 py-3">
                <div className="flex gap-2">
                  {['React', 'Next.js', 'Node.js'].map((tech) => (
                    <span key={tech} className="text-xs font-medium text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400 text-sm">Scroll to explore</p>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}