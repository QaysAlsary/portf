import React from 'react';
import { Code2, Database, Wrench, Users2 } from 'lucide-react';
import { skills } from '../mock/data';

const Skills = () => {
  const skillCategories = [
    { title: "Languages", items: skills.languages, icon: Code2, color: "cyan" },
    { title: "Frameworks", items: skills.frameworks, icon: Code2, color: "teal" },
    { title: "Backend & Database", items: skills.backend, icon: Database, color: "cyan" },
    { title: "Tools", items: skills.tools, icon: Wrench, color: "teal" },
    { title: "Professional Skills", items: skills.professional, icon: Users2, color: "cyan" }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-teal-500 mx-auto mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-lg bg-${category.color}-500/10`}>
                  <category.icon className={`w-6 h-6 text-${category.color}-500`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-cyan-500 hover:text-white dark:hover:bg-cyan-500 transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;