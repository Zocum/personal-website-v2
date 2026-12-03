import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SkipLink from "./components/SkipLink";

export default function App() {
  return (
    // "user": fade-ins keep their opacity change but drop the movement when the visitor asks for reduced motion
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
