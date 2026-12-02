import SunsetBackdrop from './components/SunsetBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Single persistent scroll-driven sunset background shared across all sections */}
      <SunsetBackdrop />

      <div className="app-foreground">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
