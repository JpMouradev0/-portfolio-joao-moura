export interface Project {
  title: string;
  description: string;
  repo: string;
  demo?: string;
  technologies: string[];
  tag: string;
}

export const projects: Project[] = [
  {
    title: "Site Dra. Simone",
    description: "Desenvolvimento de um site institucional para apresentar serviços de psicologia, com formulário de agendamento via WhatsApp, carrossel de depoimentos e layout responsivo.",
    repo: "https://github.com/JpMouradev0/Site-Dra.-Simone",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    tag: "Web / Institucional"
  },
  {
    title: "Organizador de Estudos",
    description: "Aplicação voltada ao gerenciamento e organização de rotinas de estudos diárias, semanais e mensais.",
    repo: "https://github.com/JpMouradev0/Organizador-de-Estudos",
    technologies: ["JavaScript", "HTML", "CSS"],
    tag: "Produtividade"
  },
  {
    title: "Projeto de Python",
    description: "Scripts de automação e desenvolvimento em Python voltados para resolução de problemas eficientes.",
    repo: "https://github.com/JpMouradev0/Projeto-de-python",
    technologies: ["Python"],
    tag: "Automação / Scripting"
  }
];

export const skills = [
  { name: "JavaScript", category: "Linguagens" },
  { name: "Python", category: "Linguagens" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Git", category: "Ferramentas" },
  { name: "GitHub", category: "Ferramentas" }
];
