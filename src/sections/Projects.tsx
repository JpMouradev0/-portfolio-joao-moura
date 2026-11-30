import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

interface ProjectsSectionProps {
  title: string;
  subtitle: string;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ title, subtitle }) => {
  return (
    <section id="projetos" className="py-24 px-6 bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
