import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { getProjects, getSkills } from './services/api';

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsData, skillsData] = await Promise.all([
          getProjects(),
          getSkills()
        ]);
        setProjects(projectsData);
        setSkills(skillsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects projects={projects} />
        <Skills skills={skills} />
        <Contact />
      </main>
      <footer className="container">
        <p>&copy; {new Date().getFullYear()} AI_PARTNER.dev | Synthesized with human-AI collaboration.</p>
      </footer>
    </div>
  );
}

export default App;
