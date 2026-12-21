import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
// Writing section hidden until full code-backed walkthrough posts are ready.
// import BlogSection from './components/BlogSection';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDrawer from './components/ProjectDrawer';
import CommandMenu from './components/CommandMenu';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!activeProject && !commandOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeProject, commandOpen]);

  const handleSelectFromCommand = (project) => {
    setCommandOpen(false);
    setActiveProject(project);
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header onOpenCommand={() => setCommandOpen(true)} />
      <main id="main-content">
        <Hero />
        <Projects onSelectProject={setActiveProject} />
        {/* Writing section hidden until full code-backed walkthrough posts are ready. */}
        {/* <BlogSection /> */}
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        disabledEscape={commandOpen}
      />
      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={handleSelectFromCommand}
      />
    </div>
  );
}
