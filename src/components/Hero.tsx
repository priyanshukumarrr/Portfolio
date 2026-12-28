import { useEffect, useRef } from "react";
import Marquee from "./Marquee";

export default function Hero() {
  const orb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 80;
      const y = (e.clientY / window.innerHeight - 0.5) * 80;
      if (orb.current) orb.current.style.translate = `${x}px ${y}px`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
    <header className="mx-auto max-w-6xl px-5">
      <nav className="flex items-center justify-between pt-5">
        <h2><strong>Priyanshu Kumar</strong></h2>
        <a href="#contact" className="rounded-full bg-coral px-6 py-3 font-semibold text-deep">Hire me</a>
      </nav>
      <div className="relative grid min-h-[82vh] content-center">
        <div ref={orb} aria-hidden className="transition-[translate] duration-300 ease-out absolute right-0 top-[10%] aspect-square w-[min(42vw,380px)] rounded-full bg-[radial-gradient(circle_at_32%_30%,#f6e7d0,#ff9e7a_38%,#0d6b70_72%)]" />
        <h1 className="relative text-[clamp(3.4rem,12vw,9rem)] leading-none">Websites<br />people enjoy<br />using.</h1>
        <p className="relative my-6 max-w-md">I’m Priyanshu, a frontend developer building fast, mobile-friendly sites for businesses, creators and startups.</p>
        <div className="flex items-center gap-3">
        <a href="#work" className="relative w-fit rounded-full bg-coral px-6 py-3 font-semibold text-deep">See my work</a>
        <a href="https://www.linkedin.com/in/priyanshu-kumar-2381b9301/" target="blank" className="relative w-fit rounded-full bg-coral px-6 py-3 font-semibold text-deep">LinkedIn</a>
        <a href="https://github.com/priyanshukumarrr" target="blank" className="relative w-fit rounded-full bg-coral px-6 py-3 font-semibold text-deep">Github</a>
        </div>
      </div>
    </header>
    <Marquee />
    </>
  );
}
