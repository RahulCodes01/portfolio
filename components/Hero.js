"use client";

import { Mail, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [showTechModal, setShowTechModal] = useState(false);
  const router = useRouter();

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
        className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* LEFT CONTENT */}
            <div className="space-y-8">

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200/80 border border-gray-300 rounded-full">
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-pulse"></div>
                <span className="text-gray-700 text-sm font-medium">
                  Welcome to my portfolio
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Rahul
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 font-light">
                Full Stack Developer & AI/ML Enthusiast
              </p>

 <p className="text-gray-600 text-lg max-w-lg">
  I’m a MERN and Next.js developer creating modern, high-performance applications.
  Focused on clean design, robust backends, and seamless user experiences.
</p>


              {/* CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#projects"
                  className="px-8 py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all shadow-lg flex items-center gap-2 group"
                >
                  View My Work
                  <ChevronDown
                    size={20}
                    className="group-hover:translate-y-1 transition-transform"
                  />
                </a>

                <a
                  href="#contact"
                  className="px-8 py-3.5 border-2 border-gray-400 hover:border-gray-600 text-gray-700 hover:text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all flex items-center gap-2"
                >
                  <Mail size={20} />
                  Get In Touch
                </a>
              </div>

              {/* Technologies Button */}
              <button
                onClick={() => setShowTechModal(true)}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg border border-gray-300 shadow-sm hover:shadow-md transition-all w-fit"
              >
                View Technologies →
              </button>

              {/* NEW BUTTON → OPEN NEW PAGE */}
              <button
                onClick={() => router.push("/education-certifications")}
                className="mb px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 shadow-md transition-all w-fit"
              >
                Education & Certifications →
              </button>

              {/* Stats */}
              <div className="flex gap-8 pt-8 border-t border-gray-300">
                <div>
                  <p className="text-3xl font-bold text-gray-900">10+</p>
                  <p className="text-gray-600 text-sm">Projects</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">1+</p>
                  <p className="text-gray-600 text-sm">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">40+</p>
                  <p className="text-gray-600 text-sm">Technologies</p>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center">
              <div className="relative w-64 sm:w-80">
                <div className="absolute inset-0 bg-gray-300 rounded-3xl blur-3xl opacity-30"></div>

                <div className="relative rounded-3xl overflow-hidden border-2 border-gray-300 p-1 bg-gradient-to-br from-gray-200/50 to-gray-300/50">
                  <div className="relative rounded-3xl overflow-hidden bg-white aspect-square">
                    <img
                      src="/profile.jpg"
                      className="w-full h-full object-cover"
                      alt="Rahul"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent flex items-end p-8">
                      <div className="text-white">
                        <p className="text-2xl font-bold">Rahul</p>
                        <p className="text-gray-200">Full Stack Developer</p>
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
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-[999]">
          <div className="bg-white rounded-2xl w-96 max-h-[85vh] p-6 shadow-2xl overflow-y-auto relative">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
              onClick={() => setShowTechModal(false)}
            >
              <X size={22} />
            </button>

            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Technologies I Use
            </h2>

            <div className="space-y-6">
              {Object.entries(techCategories).map(([category, items]) => (
                <div key={category}>
                  <p className="text-gray-900 font-semibold mb-2">{category}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {items.map((tech) => (
                      <div
                        key={tech}
                        className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-800 text-sm"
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
