import React from 'react';
import { Sun, Moon, Star } from 'lucide-react';

interface HeroProps {
  name: string;
  role: string;
  description: string;
}

const Hero: React.FC<HeroProps> = ({ name, role, description }) => {
  return (
    <section className="min-h-screen relative py-20 px-6 pb-12">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
          Olá, sou <span className="text-primary-400">{name}</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <a 
            href="#projetos" 
            className="inline-block px-6 py-3 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-500 transition-colors"
          >
            Ver Projetos
          </a>
          <a 
            href="mailto:joaopaulomm63@gmail.com" 
            className="inline-block px-6 py-3 border border-gray-300 text-white font-medium rounded-full hover:border-primary-400 hover:text-primary-300 transition-colors"
          >
            Contato
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
