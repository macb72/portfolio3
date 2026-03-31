import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="hr-gradient" />
        <About />
        <div className="hr-gradient" />
        <Experience />
        <div className="hr-gradient" />
        <Projects />
        <div className="hr-gradient" />
        <Skills />
        <div className="hr-gradient" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
