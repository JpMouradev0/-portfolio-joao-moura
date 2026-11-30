import React from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="bg-dark-bg min-h-screen text-gray-200">
      <Header />
      <main>
        <Hero 
          name="João Moura" 
          role="Desenvolvedor" 
          description="Desenvolvedor focado em criar soluções práticas e eficientes. Com experiência em Python, JavaScript, HTML e CSS, transformo ideias em produtos digitais funcionais."
        />
        <About 
          bio="Desenvolvedor com paixão por criar soluções digitais que resolvem problemas reais. Trabalho com uma abordagem prática, focada em código limpo, maintainable e testes."
          objectives={["Aprender novas tecnologias", "Desenvolver soluções eficientes", "Colaborar com projetos desafiadores"]}
        />
        <Projects title="Projetos Destacados" subtitle="Alguns dos projetos que desenvolvi recentemente" />
        <Skills title="Habilidades" subtitle="Tecnologias e ferramentas que domino" />
        <Contact 
          email="joaopaulomm63@gmail.com" 
          linkedin="https://www.linkedin.com/in/jo%C3%A3o-moura-dev" 
          github="https://github.com/JpMouradev0" 
        />
      </main>
      <footer className="py-8 px-6 bg-dark-bg text-center text-gray-500">
        <p className="text-sm">&copy; 2024 João Moura. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
