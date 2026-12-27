import { useEffect } from "react";
import Lenis from "lenis";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    return () => lenis.destroy();
  }, []);

  return (
    <>
      <Hero />
      <main className="mx-auto max-w-6xl px-5">
        <Projects />
        <Services />
        <Footer />
      </main>
      
    </>
  );
}
