import { Github, Linkedin, Mail, Download } from 'lucide-react';
import profilePic from "../assets/image/pro.jpg";


export default function Home() {
  const burgundy = "#800020";
  const burgundyGlow = "#A00030"; // shine effect

  return (
    <section className="min-h-screen flex items-center justify-center bg-black pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-lg font-medium" style={{ color: burgundyGlow, textShadow: `0 0 6px ${burgundyGlow}` }}>Hello, I'm</p>
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight"
                  style={{ textShadow: `0 0 8px ${burgundyGlow}, 0 0 16px ${burgundyGlow}` }}>
                Laiba Sadique
              </h1>
              <h2 className="text-2xl md:text-3xl font-light text-gray-400"
                  style={{ textShadow: `0 0 4px ${burgundyGlow}20` }}>
                 Front End Developer
              </h2>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              Passionate about creating beautiful, functional, and user-friendly applications.
              Specialized in modern web technologies and always eager to learn new skills.
            </p>

            <div className="flex flex-wrap gap-4">
              {/* Download CV Button */}
              <button
                onClick={() => {
                  window.open(myCV, "_blank"); // yahan myCV import karogi
                }}
                className="px-6 py-3 rounded-lg flex items-center gap-2 text-white transition-all duration-300 shadow-lg hover:shadow-[0_0_12px_#A00030]"
                style={{ backgroundColor: burgundy, boxShadow: `0 0 8px ${burgundyGlow}, 0 0 14px ${burgundyGlow}` }}
              >
                <Download size={20} />
              </button>

              {/* Contact Me Button */}
              <button
                onClick={() => {
                  window.open("https://wa.me/923701791047", "_blank");
                }}
                className="px-6 py-3 rounded-lg text-white transition-all duration-300 border"
                style={{
                  borderColor: `${burgundy}50`,
                  backgroundColor: "#110010",
                  boxShadow: `0 0 6px ${burgundyGlow}40`,
                  hover: `box-shadow: 0 0 12px ${burgundyGlow}`
                }}
              >
                Contact Me
              </button>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/Smartbyme15"
                className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: "#110010",
                  border: `1px solid ${burgundy}50`,
                  boxShadow: `0 0 6px ${burgundyGlow}40`,
                  color: "white"
                }}
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/laiba-sadique-40ba82330"
                className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: "#110010",
                  border: `1px solid ${burgundy}50`,
                  boxShadow: `0 0 6px ${burgundyGlow}40`,
                  color: "white"
                }}
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:laibakaimkhani2004@gmail.com"
                className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: "#110010",
                  border: `1px solid ${burgundy}50`,
                  boxShadow: `0 0 6px ${burgundyGlow}40`,
                  color: "white"
                }}
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* ---------- Profile Frame with Floating + Glow ---------- */}
          <div className="flex justify-center">
            <div className="relative group">
              {/* Outer glowing blurred frame */}
              <div className="absolute inset-0 rounded-3xl"
                   style={{
                     background: "linear-gradient(135deg, #A00030, #800020)",
                     filter: "blur(12px)",
                     opacity: 0.7,
                     transform: "scale(1.05)",
                     animation: "pulseFrame 3s ease-in-out infinite"
                   }}>
              </div>

              {/* Main frame */}
              <div className="relative w-80 h-80 rounded-3xl border-4 flex items-center justify-center overflow-hidden"
                   style={{
                     background: "linear-gradient(to bottom right, #110010, #220020)",
                     borderColor: "#800020",
                     boxShadow: "0 0 20px #A00030, 0 0 40px #A00030",
                     transition: "transform 0.3s ease-in-out"
                   }}
              >
                {/* Hover floating effect */}
                <div className="absolute inset-0 group-hover:translate-y-[-5px] transition-transform duration-500"></div>

                {/* Inner subtle shine */}
                <div className="absolute inset-0 rounded-3xl"
                     style={{
                       background: "radial-gradient(circle, #A00030 10%, transparent 70%)",
                       opacity: 0.2
                     }}>
                </div>

                {/* Profile picture */}
                <div className="w-48 h-48 border-4 border-dashed rounded-full overflow-hidden flex items-center justify-center"
                     style={{ borderColor: "#A00030" }}>
                  <img
                    src={profilePic}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Animation keyframes */}
            <style>
              {`
                @keyframes pulseFrame {
                  0%, 100% { transform: scale(1.05); }
                  50% { transform: scale(1.1); }
                }
              `}
            </style>
          </div>
          {/* ---------- End Profile Frame ---------- */}

        </div>
      </div>
    </section>
  );
}
