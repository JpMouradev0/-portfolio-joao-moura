import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-white tracking-tighter">JOÃO MOURA</a>
        <nav className="hidden md:flex gap-8">
          {['Sobre', 'Projetos', 'Contato'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
