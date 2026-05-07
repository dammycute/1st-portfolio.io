import React from 'react';
import { Terminal } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section container">
      <h2><Terminal size={24} /> About Me</h2>
      <div className="card">
        <p>
          I am a software engineer who believes that the future of development lies in the
          partnership between human creativity and machine intelligence.
        </p>
        <p>
          By integrating AI tools into every stage of the lifecycle—from architectural
          brainstorming and code generation to testing and optimization—I deliver
          higher quality code at an accelerated pace.
        </p>
      </div>
    </section>
  );
};

export default About;
