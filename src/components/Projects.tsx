import { projects } from "../data";

const tops = ["top-5", "top-11", "top-17"];

export default function Projects() {
  return (
    <section id="work">
      <h2 className="mb-8 text-5xl md:text-6xl mt-8">Selected work</h2>
      {projects.map((p, i) => (
        <article key={p.title} className={`sticky ${tops[i % 3]} ${p.color} mb-[8vh] grid items-center gap-8 rounded-4xl p-6 text-deep shadow-2xl md:min-h-120 md:grid-cols-2 md:p-12`}>
          <div>
            <h3 className="mb-4 text-4xl md:text-5xl">{p.title}</h3>
            <p>{p.text}</p>
            <a 
            href={p.link}
            target="blank"
            rel="noopener noreferrer"
            className="rounded-full px-6 py-3 text-deep flex gap-2 content-center ">
              Live Demo↗
            </a>
          </div>
          {p.image ? (
            <img src={p.image} alt={`${p.title} screenshot`} className="w-full rounded-2xl shadow-xl" />
          ) : (
            <div aria-hidden className="grid h-52 grid-cols-2 gap-3 rounded-2xl bg-deep p-4 md:h-72">
              <span className="rounded-xl bg-coral/80" />
              <span className="rounded-xl bg-sand/80" />
              <span className="col-span-2 rounded-xl bg-aqua/60" />
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
