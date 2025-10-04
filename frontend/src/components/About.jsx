import React from 'react';
import { Code, Briefcase, Users, Award } from 'lucide-react';
import { personalInfo, education, teaching } from '../mock/data';

const About = () => {
  const highlights = [
    { icon: Code, title: "Clean Code", desc: "Writing maintainable, scalable code" },
    { icon: Briefcase, title: "Team Leadership", desc: "Leading cross-functional teams" },
    { icon: Users, title: "Agile Expert", desc: "SDLC & Scrum methodologies" },
    { icon: Award, title: "Quality Focus", desc: "High standards & best practices" }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-teal-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-500/10 to-teal-500/10 border-4 border-cyan-500/20 dark:border-cyan-500/30">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white text-5xl font-bold">
                    {personalInfo.name.charAt(0)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">Profile Photo</p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 top-8 left-8 w-full h-full border-4 border-cyan-500/20 rounded-2xl"></div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
              {personalInfo.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {personalInfo.bio}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{education.degree}</p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{education.university} ({education.period})</p>
                </div>
              </div>
              {teaching.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.role}</p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{item.institution}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div key={index} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl hover:shadow-lg transition-all duration-300 group">
                  <item.icon className="w-8 h-8 text-cyan-500 mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;