export interface Skill {
  name: string;
  category: string;
}

export const useSkills = () => {
  // Dados serão importados ou passados como prop
  return [] as Skill[];
};
