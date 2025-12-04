import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-[#A00030]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-[#A00030] to-[#800020] bg-clip-text text-transparent mb-4">
              Portfolio
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creating beautiful and functional web experiences with modern technologies.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#A00030] transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#A00030] transition-colors text-sm"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#A00030] transition-colors text-sm"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('cv').scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#A00030] transition-colors text-sm"
                >
                  CV
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Technologies</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>React & JavaScript</li>
              <li>Node.js & Express</li>
              <li>Tailwind CSS</li>
              <li>PostgreSQL & MongoDB</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/Smartbyme15"
                target="_blank"
                className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-[#A00030] hover:text-white hover:bg-[#A00030] transition-all duration-300 border border-[#A00030]/20 hover:border-[#A00030]/50"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/laiba-sadique-40ba82330"
                target="_blank"
                className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-[#A00030] hover:text-white hover:bg-[#A00030] transition-all duration-300 border border-[#A00030]/20 hover:border-[#A00030]/50"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:laibakaimkhani2004@gmail.com"
                className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-[#A00030] hover:text-white hover:bg-[#A00030] transition-all duration-300 border border-[#A00030]/20 hover:border-[#A00030]/50"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#A00030]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            <p>&copy; {currentYear} Laiba Sadique. All rights reserved.</p>
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-[#A00030] hover:text-white hover:bg-[#A00030] transition-all duration-300 border border-[#A00030]/20 hover:border-[#A00030]/50"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
