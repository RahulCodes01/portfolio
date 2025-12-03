import { useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white w-full fixed top-0 left-0 z-50 border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        
        <div className="text-xl font-semibold">Rahul</div>

        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-gray-700 hover:text-black">Home</a>
          <a href="#projects" className="text-gray-700 hover:text-black">Projects</a>
          <a href="#contact" className="text-gray-700 hover:text-black">Contact</a>

          <a href="https://github.com" target="_blank">
            <Github className="w-5 h-5 text-gray-700 hover:text-black" />
          </a>
          <a href="https://linkedin.com" target="_blank">
            <Linkedin className="w-5 h-5 text-gray-700 hover:text-black" />
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 flex flex-col gap-4">
          <a href="#home" className="text-gray-700">Home</a>
          <a href="#projects" className="text-gray-700">Projects</a>
          <a href="#contact" className="text-gray-700">Contact</a>

          <div className="flex gap-4 pt-2">
            <a href="https://github.com" target="_blank">
              <Github className="w-5 h-5 text-gray-700" />
            </a>
            <a href="https://linkedin.com" target="_blank">
              <Linkedin className="w-5 h-5 text-gray-700" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
