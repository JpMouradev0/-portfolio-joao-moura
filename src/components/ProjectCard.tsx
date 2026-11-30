import React from 'react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article 
      className="group bg-dark-card rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border dark-border"
      tabIndex="0"
    >
      <div className="relative h-64 bg-gradient-to-br from-card to-dark-card flex items-center justify-center">
        <p className="text-muted text-sm capitalize">{project.tag}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 p-6">
        <h3 className="text-xl font-medium text-white group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-300 mt-1">
          {project.description}
        </p>
      </div>
      <div className="absolute top-4 right-4 flex gap-2">
        <a 
          href={project.repo} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-3 py-1.5 text-xs text-primary-400 rounded hover:text-primary-300 transition-colors"
        >
          Código Fonte
        </a>
        {project.demo && (
          <a 
            href={project.demo} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-3 py-1.5 text-xs text-accent-400 rounded hover:text-accent-300 transition-colors"
          >
            Demo
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
