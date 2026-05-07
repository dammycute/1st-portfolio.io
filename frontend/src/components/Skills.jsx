import React from 'react';
import { Layers } from 'lucide-react';

const Skills = ({ skills }) => {
  const categories = [...new Set(skills.map(s => s.category))];

  return (
    <section id="skills" className="section container">
      <h2><Layers size={24} /> Tech Stack & AI Toolkit</h2>
      <div className="grid">
        {categories.map(category => (
          <div key={category}>
            <h4 style={{ color: 'var(--secondary-color)', marginBottom: '1rem', fontFamily: 'var(--font-mono)' }}>
              {category}
            </h4>
            <div>
              {skills.filter(s => s.category === category).map(skill => (
                <span key={skill.id} className="tag" style={{ borderColor: skill.is_ai_tool ? 'var(--secondary-color)' : '#30363d' }}>
                  {skill.name} {skill.is_ai_tool && '🤖'}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
