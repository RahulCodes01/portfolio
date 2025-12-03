import { Github, Linkedin } from "lucide-react";
export default function Navbar() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      {" "}
      <div className="max-w-7xl mx-auto px-4">
        {" "}
        <div className="flex justify-center items-center h-16 sm:h-20">
          {" "}
          {/* FULL NAVBAR (mobile + desktop both) */}{" "}
          <div className=" flex items-center gap-6 sm:gap-10 bg-white/90 backdrop-blur-xl px-6 sm:px-10 py-2 rounded-full border border-gray-300 shadow-sm ">
            {" "}
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-black transition text-base sm:text-lg font-medium"
              >
                {" "}
                {item.name}{" "}
              </a>
            ))}{" "}
            <div className="w-px h-6 bg-gray-300"></div>{" "}
            <a
              href="https://github.com/RahulCodes01"
              target="_blank"
              className="text-gray-700 hover:text-black transition"
            >
              {" "}
              <Github className="w-5 h-5 sm:w-6 sm:h-6" />{" "}
            </a>{" "}
            <a
              href="https://www.linkedin.com/in/rahul-kumar-1b743a2b9"
              target="_blank"
              className="text-gray-700 hover:text-black transition"
            >
              {" "}
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />{" "}
            </a>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </nav>
  );
}
