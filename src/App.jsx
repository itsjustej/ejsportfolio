import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <div id="about" className="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <Education />
          <Skills />
        </div>
        <Contact />
      </main>
    </>
  );
}

export default App;
