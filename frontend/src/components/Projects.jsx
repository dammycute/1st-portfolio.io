import React from 'react';
import { Code } from 'lucide-react';

const Projects = ({ projects }) => {
  return (
    <section id="projects" className="section container">
      <h2><Code size={24} /> Featured Projects</h2>
      <div className="grid">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="ai-meta">
              <strong>AI Partnership:</strong> {project.ai_role_description}
              <br />
              <small>Tools: {project.ai_tools_used}</small>
            </div>
            <div style={{ marginTop: '1rem' }}>
              {project.github_link && <a href={project.github_link} className="tag">GitHub</a>}
              {project.live_link && <a href={project.live_link} className="tag">Live Demo</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
