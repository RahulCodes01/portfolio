import { Github, Linkedin } from "lucide-react";
export default function Navbar() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];
  return (
    <nav className="fixed w-full z-[100] px-6 py-8">
      <div className="max-w-7xl mx-auto flex justify-center">
        <div className="flex items-center gap-8 bg-white/70 backdrop-blur-2xl px-8 py-3 rounded-full border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-slate-500 hover:text-slate-900 transition-all text-[10px] font-bold uppercase tracking-[0.2em]"
            >
              {item.name}
            </a>
          ))}
          <div className="w-px h-4 bg-slate-200"></div>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/RahulCodes01"
              target="_blank"
              className="text-slate-400 hover:text-slate-900 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/rahul-kumar-1b743a2b9"
              target="_blank"
              className="text-slate-400 hover:text-slate-900 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
