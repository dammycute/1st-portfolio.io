import React from 'react';
import { Bot, Cpu, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero container">
      <h1>Engineering with Intelligence</h1>
      <p>
        Full-stack developer specializing in building robust applications
        by leveraging the power of Artificial Intelligence as a co-pilot.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: 'var(--primary-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bot size={20} /> <span>AI Augmented</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Cpu size={20} /> <span>Data Driven</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Zap size={20} /> <span>High Velocity</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
