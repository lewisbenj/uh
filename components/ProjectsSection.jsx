import React from 'react';
import { FileText } from 'lucide-react';

const ProjectsSection = ({ projects }) => (
  <section id="projects" className="py-16 border-t border-gray-700">
    <h3 className="text-3xl font-bold text-center text-green-400 mb-10">Featured Projects & Research</h3>
    <div className="space-y-12">
      {projects.map((project, index) => (
        <div key={index} className="bg-gray-800 p-8 rounded-xl shadow-2xl transition duration-300 border-l-4 border-green-500 hover:bg-gray-700/50 hover:shadow-green-500/20">
          <h4 className="text-2xl font-bold text-white mb-3 flex items-center">
            <FileText className="text-green-500 mr-3" size={20} />
            {project.title}
          </h4>
          <p className="text-gray-400 mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span key={i} className="px-3 py-1 text-sm font-medium bg-green-900 text-green-300 rounded-full border border-green-700 transition duration-200 hover:bg-green-700 hover:text-white">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ProjectsSection;