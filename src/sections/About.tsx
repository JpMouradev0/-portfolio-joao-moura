import React from 'react';
import { User, GraduationCap, Briefcase } from 'lucide-react';

interface AboutProps {
  bio: string;
  objectives: string[];
}

const About: React.FC<AboutProps> = ({ bio, objectives }) => {
  return (
    <section id="sobre" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Sobre Mim</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {bio}
            </p>
            <div className="mt-8 pt-8 border-t border-dark-border">
              <h3 className="text-xl font-medium text-white mb-3">Objetivos</h3>
              <ul className="list-disc pl-5 text-gray-300 space-y-2">
                {objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative">
            <div className="bg-dark-card rounded-full h-64 w-64 flex items-center justify-center md:mt-0 md:-ml-20">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-dark-card to-dark-border flex items-center justify-center">
                <span className="text-5xl font-bold">JM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
