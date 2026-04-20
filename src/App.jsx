import { useCursor } from "./hooks/useCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useCursor();

  return (
    <>
      {/* Custom cursor elements */}
      <div id="cursor" />
      <div id="cursor-ring" />

      {/* Layout */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  );
}