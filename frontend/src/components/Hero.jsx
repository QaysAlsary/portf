import React from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { personalInfo } from '../mock/data';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-cyan-500/5 to-teal-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-cyan-500/5 to-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="mb-6 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-full text-sm font-medium">
            Welcome to my portfolio
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 animate-fade-in-up">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-500">{personalInfo.name}</span>
        </h1>
        
        <p className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 mb-4 animate-fade-in-up animation-delay-200">
          {personalInfo.title}
        </p>
        
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12 animate-fade-in-up animation-delay-300">
          {personalInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
          <button
            onClick={() => scrollToSection('projects')}
            className="group px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-cyan-500/30 hover:scale-105"
          >
            View My Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <a
            href={personalInfo.cvUrl}
            download
            className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 hover:scale-105"
          >
            <Download size={20} />
            Download CV
          </a>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 hover:scale-105"
          >
            <Mail size={20} />
            Contact Me
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="text-4xl font-bold text-cyan-500 mb-2">2+</div>
            <div className="text-slate-600 dark:text-slate-400">Years Experience</div>
          </div>
          <div className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="text-4xl font-bold text-cyan-500 mb-2">10+</div>
            <div className="text-slate-600 dark:text-slate-400">Projects Completed</div>
          </div>
          <div className="p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="text-4xl font-bold text-cyan-500 mb-2">4</div>
            <div className="text-slate-600 dark:text-slate-400">Companies Worked</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;