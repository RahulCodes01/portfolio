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
    <section id="contact" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let's Work Together
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Have a project or opportunity? I'd love to hear from you.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 sm:p-8 md:p-12 space-y-8">
          {/* CTA Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={`mailto:${contactLinks.email}`}
              className="flex items-center justify-center gap-3 px-6 py-4 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <Mail className="w-5 h-5" />
              Send Email
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Me
            </a>
          </div>

          <a
            href={contactLinks.resume}
            download
            className="flex items-center justify-center gap-3 px-6 py-4 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 w-full"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>

          {/* Social Links */}
          <div className="pt-8 border-t border-gray-200">
            <p className="text-gray-600 text-center mb-6 text-sm sm:text-base">
              Connect with me on social media
            </p>
            <div className="flex justify-center gap-6">
              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-gray-900 transition-all duration-300 group-hover:scale-110 border border-gray-200">
                  <Github className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900 group-hover:text-white transition-colors" />
                </div>
                <span className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  GitHub
                </span>
              </a>

              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-blue-600 transition-all duration-300 group-hover:scale-110 border border-gray-200">
                  <Linkedin className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900 group-hover:text-white transition-colors" />
                </div>
                <span className="text-xs sm:text-sm text-gray-600 group-hover:text-blue-600 transition-colors">
                  LinkedIn
                </span>
              </a>

              <a
                href={`mailto:${contactLinks.email}`}
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-purple-600 transition-all duration-300 group-hover:scale-110 border border-gray-200">
                  <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900 group-hover:text-white transition-colors" />
                </div>
                <span className="text-xs sm:text-sm text-gray-600 group-hover:text-purple-600 transition-colors">
                  Email
                </span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-green-500 transition-all duration-300 group-hover:scale-110 border border-gray-200">
                  <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900 group-hover:text-white transition-colors" />
                </div>
                <span className="text-xs sm:text-sm text-gray-600 group-hover:text-green-500 transition-colors">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="pt-8 border-t border-gray-200 text-center space-y-2">
            <p className="text-gray-600 text-sm">
              <span className="text-gray-900 font-semibold">Email:</span>{' '}
              {contactLinks.email}
            </p>
            <p className="text-gray-600 text-sm">
              <span className="text-gray-900 font-semibold">WhatsApp:</span>{' '}
              +91 {contactLinks.whatsapp}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>© 2025 Rahul Kumar. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}