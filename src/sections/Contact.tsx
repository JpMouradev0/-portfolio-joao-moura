import React from 'react';

interface ContactSectionProps {
  email: string;
  linkedin: string;
  github: string;
}

const ContactSection: React.FC<ContactSectionProps> = ({ email, linkedin, github }) => {
  return (
    <section id="contato" className="py-24 px-6 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Vamos Conversar?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Tenho um projeto em mente ou quer colaborar? Estou aberto a novas oportunidades e conversas sobre desenvolvimento de software.
        </p>
        <div className="space-y-4 max-w-md mx-auto">
          <a 
            href={`mailto:${email}`} 
            className="inline-flex items-center px-6 py-3 bg-white text-gray-900 rounded-full hover:bg-gray-200 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1.9 2 2 2h-3l-3 3L21 21l-3-3H7c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            {email}
          </a>
          <a 
            href={linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center px-6 py-3 bg-white text-gray-900 rounded-full hover:bg-gray-200 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <path d="M18 8l-7-4 7-4v16l-7 4 7 4v-16z"></path>
            </svg>
            linkedin.com/in/joao-moura-dev
          </a>
          <a 
            href={github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center px-6 py-3 bg-white text-gray-900 rounded-full hover:bg-gray-200 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 19c-5 1-5-3-8-3-3 0-5 2-5 5 0 7 4 12 5 15 1 1 1 2 1 3v3h4v-3l1-1h7l1-1v-3c0-2 2-3 3-3s3 1 3 3v3h4v-3c0-2-2-3-3-3z"></path>
            </svg>
            github.com/JpMouradev0
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
