import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Education from './components/Education/Education';
import Contact from './components/Contact/Contact';
import ThemeProvider from './ThemeContext';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </div>
    </ThemeProvider>
    
  );
}

export default App;
