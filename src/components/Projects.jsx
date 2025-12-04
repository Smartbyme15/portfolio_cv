import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
   
    {
      title: "Restaurant Website",
      description: "A modern food website UI with smooth scrolling and menu sections.",
      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      live: "https://smartbyme15.github.io/resturant/",
      repo: "https://github.com/Smartbyme15/resturant.git",
      color: "from-red-800 to-red-900"
    },
    {
      title: "Student Portal (Firebase)",
      description: "Student portal with login/signup + database using Firebase Auth and Firestore.",
      technologies: ["HTML", "CSS", "JavaScript", "Firebase"],
      live:  "https://smartbyme15.github.io/firebase-studentPortal/",
       repo: "https://github.com/Smartbyme15/firebase-studentPortal.git",
      color: "from-rose-900 to-maroon-800"
    },
    {
      title: "Quiz App",
      description: "Interactive quiz app with timer, score system, and category-wise questions.",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "https://smartbyme15.github.io/quiz_app/",
      repo: "https://github.com/Smartbyme15/quiz_app.git",
      color: "from-maroon-600 to-maroon-900"
    },
    {
      title: "Techno Store (Fake API)",
      description: "E-commerce store using FakeStore API with product listing & dynamic UI.",
      technologies: ["HTML", "CSS", "JavaScript", "API"],
      live: "https://smartbyme15.github.io/technoStore-API/",
      repo: "https://github.com/Smartbyme15/technoStore-API.git",
      color: "from-burgundy-700 to-burgundy-900"
    },
    {
      title: "E-Commerce Website",
      description: "Front-end e-commerce website with cart system and product preview.",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "https://smartbyme15.github.io/ecommerce_website/",
      repo: "https://github.com/Smartbyme15/ecommerce_website.git",
      color: "from-red-900 to-maroon-700"
    },
    {
      title: "Flappy Bird Game",
      description: "A fun flappy bird game using canvas animations and JS physics.",
      technologies: ["HTML", "CSS", "JavaScript"],
      live: "https://smartbyme15.github.io/flappy_bird/",
      repo: "https://github.com/Smartbyme15/flappy_bird.git",
      color: "from-burgundy-800 to-red-900"
    },
  ];

  return (
    <section className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-[#A00030]">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my top projects built with modern web technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900/40 backdrop-blur-sm border border-[#A00030]/20 rounded-xl overflow-hidden hover:border-[#A00030]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-[#A00030]/25 hover:-translate-y-2 group"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold opacity-20 group-hover:opacity-30 transition-all duration-300">
                    {index + 1}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-[#A00030] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-800/60 text-[#A00030] text-xs rounded-full border border-[#A00030]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <a
                    href={project.live}
                    target="_blank"
                    className="flex-1 px-4 py-2 bg-[#A00030] text-white rounded-lg hover:bg-[#b30038] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#A00030]/40"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>

                  <a
                    href={project.repo}
                    target="_blank"
                    className="px-4 py-2 bg-slate-800 text-gray-300 rounded-lg hover:bg-slate-700 hover:text-white transition-all duration-300 border border-[#A00030]/30"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
}
