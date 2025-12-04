import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation({ activeSection, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const burgundy = "#800020";
  const burgundyGlow = "#A00030";

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'cv', label: 'CV' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 backdrop-blur-md z-50"
      style={{
        background: "rgba(10, 0, 10, 0.85)",
        borderBottom: `1px solid ${burgundyGlow}40`,
        boxShadow: `0 0 12px ${burgundyGlow}40`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div
            className="text-2xl font-bold"
            style={{
              background: `linear-gradient(90deg, ${burgundyGlow}, ${burgundy})`,
              WebkitBackgroundClip: "text",
              color: "transparent",
              textShadow: `0 0 8px ${burgundyGlow}`,
            }}
          >
            Laiba Portfolio
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="px-4 py-2 rounded-lg transition-all duration-300"
                style={{
                  color: activeSection === item.id ? "white" : "#dddddd",
                  background:
                    activeSection === item.id
                      ? `linear-gradient(135deg, ${burgundyGlow}, ${burgundy})`
                      : "transparent",
                  boxShadow:
                    activeSection === item.id
                      ? `0 0 12px ${burgundyGlow}, 0 0 20px ${burgundyGlow}`
                      : "none",
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== item.id) {
                    e.currentTarget.style.background = "#150015";
                    e.currentTarget.style.boxShadow = `0 0 10px ${burgundyGlow}40`;
                    e.currentTarget.style.color = burgundyGlow;
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== item.id) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.color = "#dddddd";
                  }
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden transition-all duration-300"
            style={{ color: burgundyGlow }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 rounded-lg transition-all duration-300"
                style={{
                  color: activeSection === item.id ? "white" : "#dddddd",
                  background:
                    activeSection === item.id
                      ? `linear-gradient(135deg, ${burgundyGlow}, ${burgundy})`
                      : "#150015",
                  boxShadow:
                    activeSection === item.id
                      ? `0 0 12px ${burgundyGlow}80`
                      : `0 0 6px ${burgundyGlow}20`,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
