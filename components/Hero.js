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
        className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
            {/* LEFT CONTENT */}
            <div className="space-y-6 md:space-y-8">

              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-50 border border-blue-200 rounded-full">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-blue-700 text-xs sm:text-sm font-medium">
                  Welcome to my portfolio
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Rahul
                </span>
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-slate-700 font-semibold">
                Full Stack Developer & AI/ML Enthusiast
              </p>

              <p className="text-slate-600 text-base sm:text-lg max-w-lg leading-relaxed">
                I craft modern, high-performance web applications with clean architecture and exceptional user experiences. Specialized in MERN and Next.js development.
              </p>

              {/* CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                <a
                  href="#projects"
                  className="px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center sm:justify-start gap-2 group text-center sm:text-left"
                >
                  View My Work
                  <ChevronDown
                    size={20}
                    className="group-hover:translate-y-1 transition-transform"
                  />
                </a>

                <a
                  href="#contact"
                  className="px-6 sm:px-8 py-3 border-2 border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2 text-center"
                >
                  <Mail size={20} />
                  Get In Touch
                </a>
              </div>

              {/* Tech & Education Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => setShowTechModal(true)}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-lg border border-slate-300 shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
                >
                  View Technologies →
                </button>

                <button
                  onClick={() => router.push("/education-certifications")}
                  className="px-6 py-2.5 bg-slate-700 hover:bg-slate-800 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
                >
                  Education & Certifications →
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-slate-200">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900">10+</p>
                  <p className="text-slate-600 text-xs sm:text-sm font-medium">Projects</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900">1+</p>
                  <p className="text-slate-600 text-xs sm:text-sm font-medium">Years Experience</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900">40+</p>
                  <p className="text-slate-600 text-xs sm:text-sm font-medium">Technologies</p>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center mt-8 lg:mt-0">
              <div className="relative w-56 sm:w-72 md:w-80">
                <div className="absolute inset-0 bg-blue-200 rounded-3xl blur-3xl opacity-20"></div>

                <div className="relative rounded-3xl overflow-hidden border-2 border-slate-300 p-1 bg-gradient-to-br from-slate-100 to-slate-200">
                  <div className="relative rounded-3xl overflow-hidden bg-slate-50 aspect-square">
                    <img
                      src="/profile.jpg"
                      className="w-full h-full object-cover"
                      alt="Rahul"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent flex items-end p-6 sm:p-8">
                      <div className="text-white">
                        <p className="text-xl sm:text-2xl font-bold">Rahul</p>
                        <p className="text-slate-200 text-sm">Full Stack Developer</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TECHNOLOGIES MODAL */}
      {showTechModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999] p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] p-6 shadow-2xl overflow-y-auto relative">
            <button
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 transition-colors"
              onClick={() => setShowTechModal(false)}
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold text-slate-900 mb-6 pr-8">
              Technologies I Use
            </h2>

            <div className="space-y-6">
              {Object.entries(techCategories).map(([category, items]) => (
                <div key={category}>
                  <p className="text-slate-900 font-semibold mb-3 text-sm uppercase tracking-wide text-blue-600">{category}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {items.map((tech) => (
                      <div
                        key={tech}
                        className="px-3 py-2.5 bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 rounded-lg text-slate-800 text-sm font-medium transition-all"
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
