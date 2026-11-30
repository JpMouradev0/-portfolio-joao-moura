import React from 'react';

interface SkillBadgeProps {
  name: string;
  category: string;
}

const SkillBadge: React.FC<SkillBadgeProps> = ({ name, category }) => {
  return (
    <span 
      className="inline-block px-3 py-1.5 bg-dark-bg text-gray-300 text-sm rounded-full capitalize"
    >
      {name}
    </span>
  );
};

export default SkillBadge;
