// components/Contact.jsx
import { Github, Linkedin, Mail, Download } from 'lucide-react'

export default function Contact() {
  // ADD YOUR CONTACT LINKS HERE
  const contactLinks = {
    email: 'officialrahul2111067@gmail.com',
    github: 'https://github.com/RahulCodes01',
    linkedin: 'https://www.linkedin.com/in/rahul-kumar-1b743a2b9?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    resume: '/resume.pdf', // Path to your resume file
  }

  return (
    <section id="contact" className="py-20 px-6 border-t border-gray-700/30">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Heading */}
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-white">Let's Work Together</h2>
          <p className="text-gray-400 text-lg">
            Have a project or opportunity? I'd love to hear from you.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`mailto:${contactLinks.email}`}
            className="px-8 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Send Me an Email
          </a>
          <a
            href={contactLinks.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-gray-400 text-white font-semibold rounded-lg hover:bg-gray-800/50 transition flex items-center justify-center gap-2"
          >
            <Download size={20} /> Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 pt-8">
          {/* GitHub */}
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition transform hover:scale-110"
            title="GitHub"
          >
            <Github size={24} />
          </a>

          {/* LinkedIn */}
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition transform hover:scale-110"
            title="LinkedIn"
          >
            <Linkedin size={24} />
          </a>

          {/* Email */}
          <a
            href={`mailto:${contactLinks.email}`}
            className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition transform hover:scale-110"
            title="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}