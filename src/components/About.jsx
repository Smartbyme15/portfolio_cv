import { Code, Palette, Zap, Users } from 'lucide-react';
import React, { useState } from "react";

export default function About() {
 const skills = [
  { name: 'HTML / CSS', level: 95 },
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'React.js / Vite', level: 88 },
  { name: 'Tailwind CSS', level: 92 },
  { name: 'Firebase / Auth', level: 80 },
  { name: 'Responsive Design', level: 93 },
  { name: 'Git / GitHub', level: 85 },
  { name: 'UI/UX Workflow', level: 78 },
 ];

 const features = [
   {
     icon: Code,
     title: 'Clean Code',
     description: 'Writing maintainable and scalable code following best practices.',
   },
   {
     icon: Palette,
     title: 'Creative Design',
     description: 'Designing beautiful and intuitive user interfaces.',
   },
   {
     icon: Zap,
     title: 'Fast Performance',
     description: 'Optimizing applications for speed and efficiency.',
   },
   {
     icon: Users,
     title: 'Team Player',
     description: 'Collaborating effectively with cross-functional teams.',
   },
 ];

 const [activeFeature, setActiveFeature] = useState(null);
 const burgundy = "#800020"; // Dark Burgundy
 const burgundyGlow = "#A00030"; // Slightly brighter for glow

 return (
   <section className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8 pt-24">
     <div className="max-w-7xl mx-auto">
       <div className="text-center mb-16">
         <h2 className="text-4xl md:text-5xl font-bold text-white mb-4"
             style={{ textShadow: `0 0 8px ${burgundyGlow}, 0 0 16px ${burgundyGlow}` }}>
           About <span style={{ color: burgundy, textShadow: `0 0 8px ${burgundyGlow}, 0 0 16px ${burgundyGlow}` }}>Me</span>
         </h2>
         <p className="text-gray-400 max-w-2xl mx-auto">
           Get to know more about my skills, experience, and what drives my passion for development.
         </p>
       </div>

       <div className="grid md:grid-cols-2 gap-12 mb-16">
         <div className="space-y-6">
           <h3 className="text-2xl font-bold text-white"
               style={{ textShadow: `0 0 6px ${burgundyGlow}` }}>My Story</h3>
           <p className="text-gray-300 leading-relaxed">
             I'm a passionate front-end developer who loves creating clean, modern, and engaging web experiences. Web development has been my interest for years, and I’ve been continuously improving my skills to build better and more creative projects.
           </p>
           <p className="text-gray-300 leading-relaxed">
             I enjoy working with modern technologies and writing neat, maintainable code. My focus is always on making user interfaces that look good, feel smooth, and provide a great experience for everyone.
           </p>
           <div className="flex gap-4 pt-4">
             <div className="text-center">
               <div className="text-3xl font-bold" style={{ color: burgundy, textShadow: `0 0 6px ${burgundyGlow}, 0 0 10px ${burgundyGlow}` }}>1+</div>
               <div className="text-gray-400 text-sm">Years Experience</div>
             </div>
             <div className="text-center">
               <div className="text-3xl font-bold" style={{ color: burgundy, textShadow: `0 0 6px ${burgundyGlow}, 0 0 10px ${burgundyGlow}` }}>30+</div>
               <div className="text-gray-400 text-sm">Projects Completed</div>
             </div>
             <div className="text-center">
               <div className="text-3xl font-bold" style={{ color: burgundy, textShadow: `0 0 6px ${burgundyGlow}, 0 0 10px ${burgundyGlow}` }}>10+</div>
               <div className="text-gray-400 text-sm">Happy Clients</div>
             </div>
           </div>
         </div>

         <div className="space-y-6">
           <h3 className="text-2xl font-bold text-white"
               style={{ textShadow: `0 0 6px ${burgundyGlow}` }}>Technical Skills</h3>
           {skills.map((skill) => (
             <div key={skill.name}>
               <div className="flex justify-between mb-2">
                 <span className="text-gray-300">{skill.name}</span>
                 <span style={{ color: burgundy, textShadow: `0 0 4px ${burgundyGlow}` }}>{skill.level}%</span>
               </div>
               <div className="w-full bg-[#110010] rounded-full h-3 overflow-hidden">
                 <div
                   style={{
                     width: `${skill.level}%`,
                     backgroundColor: burgundy,
                     boxShadow: `0 0 6px ${burgundyGlow}, 0 0 12px ${burgundyGlow}`,
                   }}
                   className="h-full rounded-full transition-all duration-1000 ease-out"
                 ></div>
               </div>
             </div>
           ))}
         </div>
       </div>

       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
         {features.map((feature) => {
           const Icon = feature.icon;
           return (
             <div
               key={feature.title}
               onClick={() => setActiveFeature(feature)}
               className="bg-[#110010] border rounded-xl p-6 transition-all duration-300 cursor-pointer"
               style={{
                 borderColor: burgundy,
                 boxShadow: `0 4px 20px ${burgundyGlow}40`,
               }}
             >
               <div
                 className="w-14 h-14 rounded-lg flex items-center justify-center mb-4"
                 style={{ backgroundColor: burgundy, boxShadow: `0 0 8px ${burgundyGlow}, 0 0 14px ${burgundyGlow}` }}
               >
                 <Icon className="text-white" size={24} />
               </div>
               <h4 className="text-xl font-bold text-white mb-2"
                   style={{ textShadow: `0 0 6px ${burgundyGlow}` }}>{feature.title}</h4>
               <p className="text-gray-400 text-sm">{feature.description}</p>
             </div>
           );
         })}
       </div>
     </div>

     {/* ✨ Modal */}
     {activeFeature && (
       <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
         <div
           className="p-6 rounded-xl max-w-lg w-full relative shadow-xl"
           style={{
             backgroundColor: "#110010",
             border: `1px solid ${burgundy}`,
             boxShadow: `0 0 12px ${burgundyGlow}, 0 0 20px ${burgundyGlow}60`,
           }}
         >
           <button
             onClick={() => setActiveFeature(null)}
             className="absolute top-3 right-3 text-white text-xl"
             style={{ color: burgundy, textShadow: `0 0 6px ${burgundyGlow}` }}
           >
             ✖
           </button>

           <div className="flex items-center gap-3 mb-4">
             <div
               className="w-12 h-12 rounded-lg flex items-center justify-center"
               style={{ backgroundColor: burgundy, boxShadow: `0 0 8px ${burgundyGlow}, 0 0 14px ${burgundyGlow}` }}
             >
               <activeFeature.icon className="text-white" size={22} />
             </div>
             <h3 className="text-2xl font-bold text-white" style={{ textShadow: `0 0 6px ${burgundyGlow}` }}>{activeFeature.title}</h3>
           </div>

           <p className="text-gray-300 leading-relaxed text-sm">
             {activeFeature.description}
             <br /><br />
             Here you can add a detailed blog-style explanation about this topic.
           </p>
         </div>
       </div>
     )}
   </section>
 );
}
