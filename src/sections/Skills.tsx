import React from 'react';
import SkillBadge from '../components/SkillBadge';
import { skills } from '../data/skills';

interface SkillsSectionProps {
  title: string;
  subtitle: string;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ title, subtitle }) => {
  return (
    <section id="habilidades" className="py-24 px-6 bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill) => (
            <SkillBadge key={skill.name} name={skill.name} category={skill.category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
