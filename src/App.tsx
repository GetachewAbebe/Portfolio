import { MotionConfig } from "framer-motion";
import About from "./components/About/About";
import Achievements from "./components/Achievements/Achievements";
import ParticlesBackground from "./components/Background/ParticlesBackground";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ParticlesBackground />
      <Navbar />
      <div className="relative">
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
