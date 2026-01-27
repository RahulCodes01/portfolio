import { Github, Linkedin, Mail, Download, MessageCircle } from 'lucide-react';

export default function Contact() {
  const contactLinks = {
    email: 'officialrahul2111067@gmail.com',
    whatsapp: '7051758520',
    github: 'https://github.com/RahulCodes01',
    linkedin: 'https://www.linkedin.com/in/rahul-kumar-1b743a2b9',
    resume: '/resume.pdf',
  };

  const whatsappLink = `https://wa.me/91${contactLinks.whatsapp}?text=Hi%20Rahul%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!`;

  return (
    <section id="contact" className="min-h-screen py-24 px-6 bg-[#f8fafc] relative overflow-hidden flex items-center justify-center">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-slate-200/40 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-200 rounded-full mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Connect</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter italic uppercase">
            LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">TALK</span>
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Building high-performance digital experiences. Open for global collaborations and innovative projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Action Card */}
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl border border-slate-200 rounded-[2.5rem] p-10 md:p-14 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
               <MessageCircle size={200} />
             </div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-10 tracking-tight uppercase italic">Direct Access</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 relative z-10">
              <a
                href={`mailto:${contactLinks.email}`}
                className="group flex items-center gap-5 p-6 bg-white border border-slate-100 rounded-2xl hover:border-slate-900 transition-all duration-300 shadow-sm"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-xl text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <Mail size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
                  <p className="text-slate-900 font-bold text-sm truncate">officialrahul2111067@gmail.com</p>
                </div>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 p-6 bg-white border border-slate-100 rounded-2xl hover:border-slate-900 transition-all duration-300 shadow-sm"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-xl text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-slate-900 font-bold text-sm">+91 7051758520</p>
                </div>
              </a>
            </div>

            <a
              href={contactLinks.resume}
              download
              className="flex items-center justify-center gap-3 px-8 py-5 bg-slate-900 text-white font-black uppercase tracking-tighter text-lg rounded-2xl hover:bg-slate-700 transition-all duration-300 shadow-xl"
            >
              <Download size={20} />
              Full Resume — PDF
            </a>
          </div>

          {/* Details Card */}
          <div className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-[2.5rem] p-10 flex flex-col shadow-sm">
            <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight uppercase italic">Follow</h3>
            
            <div className="space-y-3 mb-12">
              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-300 transition-all"
              >
                <span className="text-slate-900 font-bold uppercase tracking-widest text-[10px]">Github</span>
                <Github size={18} className="text-slate-400" />
              </a>
              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-300 transition-all"
              >
                <span className="text-slate-900 font-bold uppercase tracking-widest text-[10px]">LinkedIn</span>
                <Linkedin size={18} className="text-slate-400" />
              </a>
            </div>

            <div className="mt-auto pt-10 border-t border-slate-100">
              <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-3">Availability</p>
              <p className="text-slate-900 font-black italic tracking-tighter text-2xl uppercase">Global — Remote</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-slate-400 font-bold uppercase tracking-[0.2em] text-[9px] space-y-4 md:space-y-0 border-t border-slate-200 pt-10">
          <p>© 2026 RAHUL KUMAR — DESIGNED FOR PERFORMANCE</p>
          <div className="flex gap-10">
            <span className="hover:text-slate-900 cursor-none transition-colors">Vercel</span>
            <span className="hover:text-slate-900 cursor-none transition-colors">Aesthetic UI</span>
            <span className="hover:text-slate-900 cursor-none transition-colors">React 18</span>
          </div>
        </div>
      </div>
    </section>
  );
}