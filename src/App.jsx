import Navbar from "./componets/Navbar";
import Hero from "./componets/Hero";
import About from "./componets/About";
import Skills from "./componets/Skills";
import Projects from "./componets/Projects";
import Contact from "./componets/Contact";
import Footer from "./componets/Footer";
import Experience from "./componets/Experience";


function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar />

      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Experience/> 
        <Projects />
        <Contact />
          
      </main>

      <Footer />
    </div>
  );
}

export default App;