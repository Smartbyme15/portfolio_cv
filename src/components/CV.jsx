import { Briefcase, GraduationCap, Award, Download } from 'lucide-react';
import resumePic from '../assets/image/resume.png'; // image import

export default function CV() {
  const experience = [
    {
      role: 'Front-End / Web Developer',
      company: 'Freelance & Assignments',
      period: '2023 - 2025',
      description: 'Built interactive web apps, responsive websites, and completed projects using HTML, CSS, Bootstrap, and JavaScript. Contributed to multiple assignments and portfolio projects.',
      achievements: [
        'Developed multiple responsive websites',
        'Hands-on projects using mock/fake APIs',
        'Improved UI/UX and interactivity for client projects',
      ],
    },
    
  ];
  

  const education = [
    {
      degree: 'Saylani Mass IT Training',
      institution: 'Sep 2024 • Intro to Programming (completed) & Modern Web App Dev (ongoing)',
      period: '',
      description: '',
    },
    {
      degree: 'Intermediate in Medical',
      institution: '2023-2024 • Board of Intermediate Education, Karachi',
      period: '',
      description: '',
    },
    {
      degree: 'Matriculation',
      institution: '2022-2023 • Board of Secondary Education',
      period: '',
      description: '',
    },
  ];

  const certifications = [
    'Full Stack Web Development Certificate',
    'Introduction to Programming Certificate',
    'Hackathon Winner Certificate',
    'NetAcad Certificate',
  ];

  return (
    <section className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-[#A00030]">CV</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            My professional journey, education, and accomplishments in tech and web development.
          </p>
          <a
            href={resumePic}
            target="_blank"
            className="px-8 py-3 bg-[#A00030]/10 text-white rounded-lg hover:bg-[#A00030]/20 transition-all duration-300 shadow-lg shadow-[#A00030]/20 hover:shadow-[#A00030]/40 flex items-center gap-2 mx-auto"
          >
            <Download size={20} />
            Download / View CV
          </a>
        </div>

        <div className="space-y-16">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#A00030]/10 rounded-lg flex items-center justify-center shadow-lg shadow-[#A00030]/20">
                <Briefcase className="text-[#A00030]" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white">Work Experience</h3>
            </div>

            <div className="space-y-6">
              {experience.map((job, index) => (
                <div
                  key={index}
                  className="bg-[#111111] border border-[#A00030]/10 rounded-xl p-6 hover:border-[#A00030]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#A00030]/20"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{job.role}</h4>
                      <p className="text-[#A00030] font-medium">{job.company}</p>
                    </div>
                    <span className="text-gray-400 text-sm mt-2 md:mt-0">{job.period}</span>
                  </div>
                  <p className="text-gray-300 mb-4">{job.description}</p>
                  <ul className="space-y-2">
                    {job.achievements.map((achievement, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-[#A00030] mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#A00030]/10 rounded-lg flex items-center justify-center shadow-lg shadow-[#A00030]/20">
                <GraduationCap className="text-[#A00030]" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-[#111111] border border-[#A00030]/10 rounded-xl p-6 hover:border-[#A00030]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#A00030]/20"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                      <p className="text-[#A00030] font-medium">{edu.institution}</p>
                    </div>
                    <span className="text-gray-400 text-sm mt-2 md:mt-0">{edu.period}</span>
                  </div>
                  <p className="text-gray-300">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#A00030]/10 rounded-lg flex items-center justify-center shadow-lg shadow-[#A00030]/20">
                <Award className="text-[#A00030]" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white">Certifications</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-[#111111] border border-[#A00030]/10 rounded-xl p-4 hover:border-[#A00030]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#A00030]/20 flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-[#A00030] rounded-full"></div>
                  <span className="text-gray-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
