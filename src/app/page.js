import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import Stats from "@/components/Stats";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About/>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent my-10"></div>
      <Services/>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent my-10"></div>
      <Portfolio/>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent my-10"></div>
      <Stats/>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent my-10"></div>
      <Contact/>
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent my-10"></div>
      <Footer/>
    </main>
  );
}