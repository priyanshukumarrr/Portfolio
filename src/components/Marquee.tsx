import { useEffect, useRef } from "react";

const text = "Business websites ✦ Landing pages ✦ React interfaces ✦ ".repeat(8);

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = () => {
      if (ref.current) ref.current.style.transform = `translateX(${-(window.scrollY * 0.6) % 1200}px)`;
    };
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);

  return (
    <div aria-hidden className="-mx-5 -rotate-2 overflow-hidden whitespace-nowrap bg-sand py-3 text-deep">
      <div ref={ref} className="inline-block font-display text-3xl font-extrabold">{text}</div>
    </div>
  );
}
