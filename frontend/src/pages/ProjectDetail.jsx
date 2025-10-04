import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, Briefcase, Code2, CheckCircle2 } from 'lucide-react';
import { projects } from '../mock/data';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Project Not Found</h1>
          <Link to="/" className="text-cyan-500 hover:text-cyan-600">Go back home</Link>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex(p => p.id === projectId);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        <img
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 via-transparent to-transparent"></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-cyan-500 mb-6 transition-colors duration-200"
            >
              <ArrowLeft size={20} />
              Back
            </button>
            
            <div className="mb-4">
              <span className="px-4 py-2 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-full text-sm font-medium">
                {project.category}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
              {project.title}
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              {project.shortDesc}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:scale-105"
                >
                  <ExternalLink size={20} />
                  View Live
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:scale-105"
                >
                  <Github size={20} />
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Project Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="w-5 h-5 text-cyan-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Role</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">{project.role}</p>
          </div>

          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-cyan-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Timeline</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">{project.timeline}</p>
          </div>

          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="w-5 h-5 text-cyan-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Company</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">{project.company}</p>
          </div>
        </div>

        {/* Overview */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Overview</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.overview}
          </p>
        </div>

        {/* Technologies */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Technologies Used</h2>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-lg font-medium hover:bg-cyan-500 hover:text-white transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-200 dark:border-red-800">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Challenge</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="p-8 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-200 dark:border-green-800">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Solution</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg hover:shadow-lg transition-all duration-300">
                <CheckCircle2 className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Project Gallery</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.images.map((image, index) => (
              <div key={index} className="aspect-video rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <img
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation to other projects */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Explore More Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Link
              to={`/project/${prevProject.id}`}
              className="group p-6 bg-slate-50 dark:bg-slate-800 rounded-xl hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
            >
              <span className="text-sm text-slate-500 dark:text-slate-400 mb-2 block">Previous Project</span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-500 transition-colors duration-200">
                {prevProject.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">{prevProject.shortDesc}</p>
            </Link>

            <Link
              to={`/project/${nextProject.id}`}
              className="group p-6 bg-slate-50 dark:bg-slate-800 rounded-xl hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
            >
              <span className="text-sm text-slate-500 dark:text-slate-400 mb-2 block">Next Project</span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-500 transition-colors duration-200">
                {nextProject.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">{nextProject.shortDesc}</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;