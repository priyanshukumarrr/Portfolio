import { services, background } from "../data";

export default function Services() {
  return (
    <>
      <h2 className="mb-8 mt-28 text-5xl md:text-6xl">What I can build</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="flex min-h-64 flex-col justify-end gap-3 rounded-3xl bg-deep p-7 transition hover:-translate-y-2 hover:bg-aqua hover:text-deep active:bg-aqua active:text-deep">
            <h3 className="text-3xl">{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-8 mt-28 text-5xl md:text-6xl">Background</h2>
      <ul className="flex flex-wrap gap-3">
        {background.map((b) => (
          <li key={b} className="rounded-full border border-aqua px-5 py-2">{b}</li>
        ))}
      </ul>
    </>
  );
}
